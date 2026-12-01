import hashlib
import json
from contextlib import asynccontextmanager
import pytest
from fastapi.testclient import TestClient
from app.main import create_app
from app.hub_catalog import HubCatalog, HubInvalid

DATASET = "spain.labour.epa.annual"
BASE = {"primary_snapshot_checked_on": "2026-12-01", "historical_availability": None,
        "temporal_note": "Consulta, no disponibilidad histórica.", "records": [{"year": "2024"}]}

@pytest.mark.parametrize("change", [None, "missing", "wrong_date", "available", "empty_note"])
def test_labour_context_and_invalid_inputs(change):
    doc = dict(BASE)
    if change == "missing": doc.pop("historical_availability")
    if change == "wrong_date": doc["primary_snapshot_checked_on"] = "2025-11-14"
    if change == "available": doc["historical_availability"] = "2018"
    if change == "empty_note": doc["temporal_note"] = ""
    raw = json.dumps(doc).encode(); sha = hashlib.sha256(raw).hexdigest()
    manifest = json.dumps({"schema":"idealab.dataset.snapshot.v1", "dataset_id":DATASET,
                           "sha256":sha, "snapshot":f"snapshots/{sha}.json", "records":1}).encode()
    fail = False
    async def fetch(path):
        if fail: raise HubInvalid("unavailable")
        return manifest if path.endswith("manifest.json") else raw
    app = create_app()
    @asynccontextmanager
    async def lifespan(a):
        a.state.hub = HubCatalog(fetch, ttl=0); yield
    app.router.lifespan_context = lifespan
    with TestClient(app) as client:
        url=f"/v1/datasets/{DATASET}/records"
        result=client.get(url)
        if change is not None:
            assert result.status_code==503
        else:
            assert result.status_code==200
            context=result.json()["capture_context"]
            assert context=={k: BASE[k] for k in ("primary_snapshot_checked_on", "historical_availability", "temporal_note")}
            fail=True
            stale=client.get(url).json()
            assert stale["stale"] and stale["capture_context"]==context
