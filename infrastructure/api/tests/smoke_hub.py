"""Exercise the eight public sources through the isolated running container."""
import json
import urllib.request

def get(path):
    with urllib.request.urlopen('http://127.0.0.1:8080' + path, timeout=45) as response:
        return json.load(response)

datasets = get('/v1/datasets')
assert len(datasets) == 8 and len(set(datasets)) == 8
counts = {}
for dataset in datasets:
    page = get('/v1/datasets/' + dataset + '/records?limit=1')
    assert page['dataset_id'] == dataset and page['total'] > 0
    assert len(page['items']) == 1 and len(page['sha256']) == 64 and page['stale'] is False
    counts[dataset] = page['total']
print(json.dumps({'verified_datasets': len(counts), 'records': sum(counts.values())}))
