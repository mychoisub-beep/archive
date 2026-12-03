"""사용법: python3 -I tools/merge.py 2026-12-17 /mnt/user-data/uploads/Downloads
3개 파일(rank_YYYYMMDD_musinsa/29cm/wconcept.json)을 data/YYYY-MM-DD.json으로 합치고 data/index.json에 날짜를 추가한다."""
import json, sys, os, collections
date, folder = sys.argv[1], sys.argv[2]
ymd = date.replace('-', '')
out = {'date': date, 'sites': {}}
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for f in ['musinsa', '29cm', 'wconcept']:
    path = os.path.join(folder, f'rank_{ymd}_{f}.json')
    if not os.path.exists(path):
        print('없음:', path); continue
    d = json.load(open(path, encoding='utf-8'))
    out['sites'][d['site']] = d['lists']
    for k, v in d['lists'].items():
        bad = sum(1 for i in v if not i.get('p') or not i.get('b') or not i.get('n'))
        print(d['site'], k, len(v), '불량', bad, '상위브랜드', collections.Counter(i['b'] for i in v).most_common(2))
json.dump(out, open(os.path.join(here, 'data', f'{date}.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
idx_p = os.path.join(here, 'data', 'index.json')
idx = json.load(open(idx_p)) if os.path.exists(idx_p) else []
if date not in idx: idx.append(date)
json.dump(sorted(idx), open(idx_p, 'w'), ensure_ascii=False)
print('저장 완료', date, '회차 수', len(idx))
