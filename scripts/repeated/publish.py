"""Keeps the clean, complete questions (no cut-off sentences, table data or broken maths symbols),
at most 15 per subject, for subjects with at least 2 repeated questions."""
import json, re, sys

d = json.load(open(sys.argv[1]))


def bad(q):
    w = q.split()
    return (re.search(r'https?:|www\.|\.com|[>|\\~_]', q) or re.search(r'\b(using|by|from|as|is|are|that|which|on|at)$', q, re.I)
            or any(re.fullmatch(r'[b-z]', x) for x in w) or re.search(r'\b(of|and|the|in|on|for|with|to|a|an|[Oo]f|[Tt]he)$', q) or re.search('[\U0001D400-\U0001D7FF]', q)
            or sum(1 for x in w if re.fullmatch(r'[\d.,/()-]+', x)) / max(1, len(w)) > 0.35 or len(q) > 400)


def fix(q):
    """Small repairs that keep the paper's own words: option labels, stray quote or comma, spacing."""
    q = re.sub(r'^\(?[A-Ea-e][.)]\s+(?=[A-Z])', '', q)            # "A) Define ..." -> "Define ..."
    q = re.sub(r'\s+([?.,;:])', r'\1', q)
    q = re.sub(r'\s{2,}', ' ', q).strip()
    q = re.sub(r'[,;]+$', '', q).strip()
    if q.count('"') % 2 == 1:
        q = q.replace('"', '')
    q = re.sub(r'\b([A-Za-z]{4,}) \1\b', r'\1-\1', q)               # "drug drug interaction" -> "drug-drug interaction"
    return q


def bad2(q):
    stop = set('write note explain describe discuss define give list about briefly detail brief following with the and of in on for any short notes what is are'.split())
    return (not [w for w in re.findall(r'[a-z]{4,}', q.lower()) if w not in stop]   # nothing left once the question words go: the list after "Discuss the following" was lost
            or q.count('(') > q.count(')') or re.search('[\ue000-\uf8ff\u00a9\u00ae]', q) or re.search(r'\bPART\b', q) or q.endswith(':')   # garbled symbols, header leftovers, a list that was lost
            or re.search(r'\bfollowing\b[?.]?$', q, re.I))


out = {}
for k, v in d.items():
    items = []
    for r in v['repeated']:
        q = fix(r['q'])
        if bad(q) or bad2(q):
            continue
        items.append({'q': q, 'times': r['times'], 'sessions': r['sessions'], 'short': r['kind'] == 'short'})
    if len(items) >= 2:
        out[k] = {'checked': v['papers'], 'items': items[:15]}
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
print(f'{len(out)} subjects, {sum(len(v["items"]) for v in out.values())} questions -> {sys.argv[2]}')
