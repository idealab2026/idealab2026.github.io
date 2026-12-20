import copy
import hashlib
import json
from contextlib import asynccontextmanager
from pathlib import Path
import pytest
from fastapi.testclient import TestClient
from app.main import create_app
from app.hub_catalog import HubCatalog, HubInvalid

DATASET='spain.minimum-wage.smi.annual'
PROVENANCE=json.loads((Path(__file__).parent/'fixtures/smi-provenance.json').read_text())

@pytest.mark.parametrize('change',[None,'missing','null_absent','non_null','empty_note','bad_date','missing_norm','duplicate_year','extra','invalid_notice','missing_schema'])
def test_smi_context_and_stale(change):
    p=copy.deepcopy(PROVENANCE)
    if change=='missing_schema': p.pop('schema')
    if change=='null_absent': p.pop('historical_availability')
    if change=='non_null': p['historical_availability']='2021'
    if change=='empty_note': p['legal_review']=''
    if change=='bad_date': p['legal_publications'][0]['publication_date']='no-date'
    if change=='missing_norm': p['legal_publications'].pop()
    if change=='duplicate_year': p['legal_publications'][0]['observed_year']=2019
    if change=='extra': p['unexpected']='extra'
    if change=='invalid_notice': p['reuse_notices'][0]['notice_url']='bad'
    doc={'schema':'idealab.spain.minimum-wage.smi.annual.v1','records':[{'year':'2021'}]}
    if change!='missing':doc['provenance']=p
    raw=json.dumps(doc,ensure_ascii=False).encode();sha=hashlib.sha256(raw).hexdigest()
    manifest=json.dumps({'schema':'idealab.dataset.snapshot.v1','dataset_id':DATASET,'sha256':sha,'snapshot':f'snapshots/{sha}.json','records':1}).encode()
    fail=False
    async def fetch(path):
        if fail:raise HubInvalid('unavailable')
        return manifest if path.endswith('manifest.json') else raw
    app=create_app()
    @asynccontextmanager
    async def lifespan(a):
        a.state.hub=HubCatalog(fetch,ttl=0);yield
    app.router.lifespan_context=lifespan
    with TestClient(app) as client:
        url=f'/v1/datasets/{DATASET}/records'
        response=client.get(url)
        if change is not None:assert response.status_code==503
        else:
            assert response.status_code==200
            body=response.json();assert body['capture_context']==PROVENANCE
            fail=True;stale=client.get(url).json()
            assert stale['stale'] and stale['capture_context']==PROVENANCE
