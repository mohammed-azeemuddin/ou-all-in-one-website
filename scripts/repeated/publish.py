"""Keeps the clean, complete questions (no cut-off sentences, table data or broken maths symbols),
at most 15 per subject, for subjects with at least 2 repeated questions."""
import json, re, sys

d = json.load(open(sys.argv[1]))


def bad(q):
    w = q.split()
    return (re.search(r'https?:|www\.|\.com|[>|\\~_]', q) or re.search(r'\b(using|by|from|as|is|are|that|which|on|at)$', q, re.I)
            or any(re.fullmatch(r'[b-z]', x) for x in w) or re.search(r'\b(of|and|the|in|on|for|with|to|a|an|[Oo]f|[Tt]he)$', q) or re.search('[\U0001D400-\U0001D7FF]', q)
            or sum(1 for x in w if re.fullmatch(r'[\d.,/()-]+', x)) / max(1, len(w)) > 0.35 or len(q) > 400)


out = {}
for k, v in d.items():
    items = [{'q': r['q'], 'times': r['times'], 'sessions': r['sessions'], 'short': r['kind'] == 'short'} for r in v['repeated'] if not bad(r['q'])]
    if len(items) >= 2:
        out[k] = {'checked': v['papers'], 'items': items[:15]}
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print(f'{len(out)} subjects, {sum(len(v["items"]) for v in out.values())} questions -> {sys.argv[2]}')
