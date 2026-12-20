"""Exercise the twelve public sources through the isolated running container."""
import json
import urllib.request

def get(path):
    with urllib.request.urlopen('http://127.0.0.1:8080' + path, timeout=45) as response:
        return json.load(response)

datasets = get('/v1/datasets')
assert len(datasets) == 12 and len(set(datasets)) == 12
counts = {}
for dataset in datasets:
    page = get('/v1/datasets/' + dataset + '/records?limit=1')
    assert page['dataset_id'] == dataset and page['total'] > 0
    if dataset == 'spain.wages.epa2024.capture':
        assert page['total'] == 30
        assert page['capture_context']['primary_snapshot_published_on'] == '2025-11-14'
        assert page['capture_context']['historical_availability'] is None
        assert page['capture_context']['temporal_note']
    elif dataset == 'spain.labour.epa.annual':
        assert page['total'] == 32
        assert page['capture_context']['primary_snapshot_checked_on'] == '2026-12-01'
        assert page['capture_context']['historical_availability'] is None
        assert page['capture_context']['temporal_note']
    elif dataset == 'spain.minimum-wage.smi.annual':
        assert page['total'] == 18
        assert page['capture_context']['historical_availability'] is None
        assert len(page['capture_context']['legal_publications']) == 9
        assert page['capture_context']['legal_review']
    else:
        assert page['capture_context'] is None
    assert len(page['items']) == 1 and len(page['sha256']) == 64 and page['stale'] is False
    counts[dataset] = page['total']
print(json.dumps({'verified_datasets': len(counts), 'records': sum(counts.values())}))
