import hashlib
import json
from contextlib import asynccontextmanager

import httpx
from fastapi.testclient import TestClient

from app.hub_catalog import DATASETS, HubCatalog, HubInvalid, _rows
from app.main import create_app
from app.sources import PublicSourceClient, SourceUnavailable

def test_finance_preserves_three_record_types():
    rows = _rows('finance', {'hechos':[{'codigo':'A','estado_dato':'ajuste_tecnico'}],
                             'fuentes':[{'source_id':'F'}],
                             'figuras':[{'figura':'IVA','es_sumable_en_sankey':'no'}]})
    assert [row['record_type'] for row in rows] == ['hechos','fuentes','figuras']
    assert rows[-1]['data']['es_sumable_en_sankey'] == 'no'


def test_hub_asgi_contract_and_failure():
    app = create_app()
    dataset = 'midas.algorithms.coverage'
    path, _ = DATASETS[dataset]
    raw = json.dumps({'entries': [{'slot': 'IL-001', 'name': 'Fixture'},
                                 {'slot': 'IL-002', 'name': 'Other'}]}).encode()
    digest = hashlib.sha256(raw).hexdigest()
    manifest = {'schema': 'idealab.dataset.snapshot.v1', 'dataset_id': dataset,
                'sha256': digest, 'snapshot': f'snapshots/{digest}.json', 'records': 2,
                'canonical_source': 'https://example.org/fixture', 'quality': 'fixture'}
    failed = False

    def handler(request):
        if failed:
            return httpx.Response(503)
        if request.url.path.endswith(path + 'manifest.json'):
            return httpx.Response(200, json=manifest)
        if request.url.path.endswith(path + manifest['snapshot']):
            return httpx.Response(200, content=raw)
        return httpx.Response(404)

    @asynccontextmanager
    async def lifespan(a):
        async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
            source = PublicSourceClient(http)
            async def fetch(key):
                try:
                    return await source.read_hub(key)
                except SourceUnavailable as exc:
                    raise HubInvalid('unavailable') from exc
            a.state.hub = HubCatalog(fetch, ttl=0)
            yield

    app.router.lifespan_context = lifespan
    with TestClient(app) as client:
        assert len(client.get('/v1/datasets').json()) == 10
        assert '/v1/datasets/{dataset_id}/records' in client.get('/openapi.json').json()['paths']
        url = f'/v1/datasets/{dataset}/records'
        response = client.get(url, params={'q': 'fixture', 'limit': 1})
        assert response.status_code == 200
        body = response.json()
        assert body['total'] == 1 and body['items'][0]['slot'] == 'IL-001'
        assert body['sha256'] == digest and body['stale'] is False
        assert body['capture_context'] is None
        assert client.get(url, params={'limit': 101}).status_code == 422
        assert client.get(url, params={'q': 'x' * 121}).status_code == 422
        assert client.get('/v1/datasets/unknown/records').status_code == 404
        assert client.get('/v1/datasets/spain.public-finance.2024/records').status_code == 503
        failed = True
        fallback = client.get(url).json()
        assert fallback['stale'] is True and fallback['verified_at'] == body['verified_at']
        assert client.get('/v1/datasets/midas.research.candidates/records').status_code == 503
