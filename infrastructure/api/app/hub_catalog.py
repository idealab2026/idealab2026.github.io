"""Read-only access to verified public snapshots. No research models are run."""
import asyncio
import hashlib
import json
import re
import time
from datetime import datetime, timezone
from .schemas import SmiCaptureContext

DATASETS = {
    'midas.algorithms.coverage': ('midas/coverage/', 'entries'),
    'midas.research.candidates': ('midas/candidates/', 'candidates'),
    'telarana.sources.public': ('telarana/sources/', 'array'),
    'spain.population.public': ('spain/population/', 'records'),
    'spain.prices.base2021.public': ('spain/prices-base2021/', 'records'),
    'spain.minimum-wage.smi.annual': ('spain/minimum-wage-smi/', 'records'),
    'spain.labour.epa.annual': ('spain/labour-epa/', 'records'),
    'spain.wages.epa2024.capture': ('spain/wages-epa2024/', 'records'),
    'spain.public-finance.2024': ('spain/public-finance-2024/', 'finance'),
    'biblioteca.infographics.index': ('biblioteca/infographics/', 'images'),
    'biblioteca.catalog.metadata': ('biblioteca/catalog-metadata/', 'books'),
    'history.timeline.dates': ('history/timeline-dates/', 'items'),
}

class HubInvalid(Exception):
    pass

class HubNotFound(Exception):
    pass

def _json(raw):
    def reject(value):
        raise ValueError('non-finite number')
    return json.loads(raw, parse_constant=reject)

def _rows(kind, doc):
    if kind == 'array':
        rows = doc
    elif kind == 'images':
        rows = []
        for slug, book in doc['books'].items():
            if 'book' in book:
                rows.append({'book': slug, 'kind': 'book', 'id': None, 'image': book['book']})
            rows.extend({'book': slug, 'kind': 'chapter', 'id': key, 'image': value}
                        for key, value in book.get('chapters', {}).items())
            rows.extend({'book': slug, 'kind': 'volume', 'id': v['id'], 'image': v['image']}
                        for v in book.get('volumes', []))
    elif kind == 'books':
        rows = []
        for book in doc['books']:
            rows.append({'kind': 'book', **{k: v for k, v in book.items() if k != 'chapters'}})
            rows.extend({'kind': 'chapter', 'book': book['slug'], **chapter} for chapter in book['chapters'])
    elif kind == 'finance':
        rows = [{'record_type': kind, 'data': row} for kind in ('hechos', 'fuentes', 'figuras') for row in doc[kind]]
    else:
        rows = doc[kind]
    if not isinstance(rows, list) or any(not isinstance(row, dict) for row in rows):
        raise ValueError('invalid records')
    return rows

def verify(dataset_id, manifest_raw, snapshot_raw):
    """Validate identity, path, count, bytes and record shape before use."""
    try:
        _, kind = DATASETS[dataset_id]
        manifest = _json(manifest_raw)
        sha = manifest['sha256']
        if (manifest['schema'] != 'idealab.dataset.snapshot.v1' or
            manifest['dataset_id'] != dataset_id or not isinstance(sha, str) or
            not re.fullmatch(r'[0-9a-f]{64}', sha) or
            manifest['snapshot'] != f'snapshots/{sha}.json' or
            type(manifest['records']) is not int or manifest['records'] < 0 or
            hashlib.sha256(snapshot_raw).hexdigest() != sha):
            raise ValueError('manifest or hash mismatch')
        rows = _rows(kind, _json(snapshot_raw))
        if len(rows) != manifest['records']:
            raise ValueError('record count mismatch')
        return manifest, rows
    except (KeyError, TypeError, ValueError, UnicodeError, AttributeError) as exc:
        raise HubInvalid('Public snapshot failed verification') from exc

class HubCatalog:
    """Short in-process cache; verified fallback is explicitly marked stale."""
    def __init__(self, fetch, ttl=300):
        self.fetch, self.ttl = fetch, ttl
        self.cache = {}
        self.locks = {key: asyncio.Lock() for key in DATASETS}

    async def get(self, dataset_id, offset=0, limit=25, query=None):
        if dataset_id not in DATASETS:
            raise HubNotFound('Dataset not found')
        async with self.locks[dataset_id]:
            entry = self.cache.get(dataset_id)
            stale = False
            if entry is None or time.monotonic() - entry['clock'] >= self.ttl:
                try:
                    path, _ = DATASETS[dataset_id]
                    manifest_raw = await self.fetch(path + 'manifest.json')
                    manifest = _json(manifest_raw)
                    sha = manifest.get('sha256')
                    if (not isinstance(sha, str) or not re.fullmatch(r'[0-9a-f]{64}', sha) or
                        manifest.get('snapshot') != f'snapshots/{sha}.json'):
                        raise HubInvalid('Invalid snapshot path')
                    snapshot_raw = await self.fetch(path + manifest['snapshot'])
                    manifest, rows = verify(dataset_id, manifest_raw, snapshot_raw)
                    context = None
                    if dataset_id == 'spain.wages.epa2024.capture':
                        document = _json(snapshot_raw)
                        published = document.get('primary_snapshot_published_on')
                        available = document.get('historical_availability')
                        note = document.get('temporal_note')
                        if ('historical_availability' not in document or published != '2025-11-14' or available is not None or
                            not isinstance(note, str) or not 1 <= len(note) <= 500):
                            raise HubInvalid('Invalid temporal context')
                        context = {'primary_snapshot_published_on': published,
                                   'historical_availability': available, 'temporal_note': note}
                    if dataset_id == 'spain.labour.epa.annual':
                        document = _json(snapshot_raw)
                        checked = document.get('primary_snapshot_checked_on')
                        available = document.get('historical_availability')
                        note = document.get('temporal_note')
                        if ('historical_availability' not in document or checked != '2026-12-01' or available is not None or
                            not isinstance(note, str) or not 1 <= len(note) <= 500):
                            raise HubInvalid('Invalid temporal context')
                        context = {'primary_snapshot_checked_on': checked,
                                   'historical_availability': available, 'temporal_note': note}
                    if dataset_id == 'spain.minimum-wage.smi.annual':
                        document = _json(snapshot_raw)
                        provenance = document.get('provenance')
                        if not isinstance(provenance, dict):
                            raise HubInvalid('Missing SMI provenance')
                        context = SmiCaptureContext.model_validate(provenance).model_dump(mode='json', by_alias=True)
                        if {item['observed_year'] for item in context['legal_publications']} != set(range(2018, 2027)):
                            raise HubInvalid('Incomplete SMI legal dates')
                    entry = {'manifest': manifest, 'rows': rows, 'clock': time.monotonic(),
                             'capture_context': context,
                             'verified_at': datetime.now(timezone.utc).isoformat()}
                    self.cache[dataset_id] = entry
                except (HubInvalid, ValueError, TypeError, UnicodeError, AttributeError) as exc:
                    if entry is None:
                        raise HubInvalid('Public snapshot unavailable or invalid') from exc
                    stale = True
            rows = entry['rows']
            if query:
                needle = query.casefold()
                rows = [row for row in rows if needle in json.dumps(row, ensure_ascii=False).casefold()]
            manifest = entry['manifest']
            return {'dataset_id': dataset_id, 'total': len(rows), 'offset': offset, 'limit': limit,
                    'items': rows[offset:offset+limit], 'sha256': manifest['sha256'],
                    'canonical_source': manifest.get('canonical_source'),
                    'scope': manifest.get('scope'), 'quality': manifest.get('quality'),
                    'capture_context': entry.get('capture_context'),
                    'source_retrieved_at': manifest.get('retrieved_at'),
                    'verified_at': entry['verified_at'], 'stale': stale}
