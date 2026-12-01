import hashlib
import json
from contextlib import asynccontextmanager
import pytest
from fastapi.testclient import TestClient
from app.main import create_app
from app.hub_catalog import HubCatalog, HubInvalid

DATASET='spain.wages.epa2024.capture'

def test_temporal_context_survives_stale_refresh():
    doc={'primary_snapshot_published_on':'2025-11-14','historical_availability':None,
         'temporal_note':'Fecha de captura, no disponibilidad histórica.',
         'records':[{'year':'2024','reference_period':'2025','value':'2001.4'}]}
    raw=json.dumps(doc).encode();sha=hashlib.sha256(raw).hexdigest()
    m=json.dumps({'schema':'idealab.dataset.snapshot.v1','dataset_id':DATASET,
       'sha256':sha,'snapshot':f'snapshots/{sha}.json','records':1}).encode()
    failure=False
    async def fetch(path):
        if failure: raise HubInvalid('unavailable')
        return m if path.endswith('manifest.json') else raw
    a=create_app()
    @asynccontextmanager
    async def lifespan(app):
        app.state.hub=HubCatalog(fetch,ttl=0);yield
    a.router.lifespan_context=lifespan
    with TestClient(a) as client:
        url=f'/v1/datasets/{DATASET}/records'
        response=client.get(url);assert response.status_code==200
        first=response.json();context=first['capture_context']
        assert context=={k:doc[k] for k in ('primary_snapshot_published_on','historical_availability','temporal_note')}
        failure=True
        stale=client.get(url).json();assert stale['stale'] is True
        assert stale['capture_context']==context

@pytest.mark.parametrize('bad_context', [
    {'primary_snapshot_published_on':'2025-11-14', 'temporal_note':'nota'},
    {'primary_snapshot_published_on':'2025-11-14', 'historical_availability':'2019', 'temporal_note':'nota'},
    {'primary_snapshot_published_on':'2024-01-01', 'historical_availability':None, 'temporal_note':'nota'},
    {'primary_snapshot_published_on':'2025-11-14', 'historical_availability':None, 'temporal_note':''},
    {'primary_snapshot_published_on':'2025-11-14', 'historical_availability':None, 'temporal_note':12},
])
def test_invalid_temporal_context_is_rejected_even_with_matching_hash(bad_context):
    doc={**bad_context, 'records':[{'year':'2024', 'value':'2001.4'}]}
    raw=json.dumps(doc).encode();sha=hashlib.sha256(raw).hexdigest()
    manifest=json.dumps({'schema':'idealab.dataset.snapshot.v1','dataset_id':DATASET,
        'sha256':sha,'snapshot':f'snapshots/{sha}.json','records':1}).encode()
    async def fetch(path):
        return manifest if path.endswith('manifest.json') else raw
    app=create_app()
    @asynccontextmanager
    async def lifespan(a):
        a.state.hub=HubCatalog(fetch);yield
    app.router.lifespan_context=lifespan
    with TestClient(app) as client:
        assert client.get(f'/v1/datasets/{DATASET}/records').status_code==503

def test_invalid_refresh_keeps_the_last_verified_context():
    doc={'primary_snapshot_published_on':'2025-11-14','historical_availability':None,
         'temporal_note':'Fecha de captura, no disponibilidad histórica.',
         'records':[{'year':'2024','reference_period':'2025','value':'2001.4'}]}
    invalid=False
    async def fetch(path):
        candidate=dict(doc)
        if invalid:
            candidate.pop('historical_availability')
        raw=json.dumps(candidate).encode();sha=hashlib.sha256(raw).hexdigest()
        manifest=json.dumps({'schema':'idealab.dataset.snapshot.v1','dataset_id':DATASET,
            'sha256':sha,'snapshot':f'snapshots/{sha}.json','records':1}).encode()
        return manifest if path.endswith('manifest.json') else raw
    app=create_app()
    @asynccontextmanager
    async def lifespan(a):
        a.state.hub=HubCatalog(fetch,ttl=0);yield
    app.router.lifespan_context=lifespan
    with TestClient(app) as client:
        url=f'/v1/datasets/{DATASET}/records'
        first=client.get(url).json()
        invalid=True
        second=client.get(url).json()
        assert second['stale'] is True
        assert second['sha256']==first['sha256']
        assert second['capture_context']==first['capture_context']
