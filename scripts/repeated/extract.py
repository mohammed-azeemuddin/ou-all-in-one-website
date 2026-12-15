"""Extract question parts from OU paper PDFs and group repeated ones per subject.
Usage: python extract.py map.json out.json [subject-key ...]"""
import json, math, re, sys, collections
import fitz

QSTART = re.compile(r'^\s*(\d{1,2})\s*(?:[.)]|(?=\(\s*[a-e]\s*\)))\s*(.*)$')
SUB = re.compile(r'^\s*\(?([a-e]|i{1,3}|iv)\)\s*(.*)$', re.I)
PART = re.compile(r'^\s*PART\s*[-–:]?\s*([ABC])\b', re.I)
JUNK = re.compile(r'(OU\s*-\s*1701|Library|G\.?\s*Pulla Reddy|HYDERABAD|Code No|FACULTY OF|Examination|Subject\s*:|Time\s*:|Max\.?\s*Marks|Note\s*:|Answer (any|all)|carry equal|^\*+$|\(\s*\d+\s*[x×]\s*\d+\s*=\s*\d+\s*Marks?\s*\))', re.I)


def lines_of(path):
    doc = fitz.open(path)
    return [l for p in doc for l in p.get_text().splitlines()]


def parts_of(path):
    """[(kind, text)] kind = 'short' (Part A, 2 marks) or 'long'."""
    out, cur, part, started = [], None, None, False
    nums_seen = set()

    def flush():
        nonlocal cur
        if cur:
            text = re.sub(r'^\s*\(?[Aa][.)]\s+', '', cur[1])
            for piece in re.split(r'\s\(?[b-eB-E][.)]\s+(?=[A-Z])', text) if text != cur[1] else [text]:
                piece = clean(piece)
                if len(piece.split()) >= 2 and re.search(r'[a-z]', piece):
                    out.append((cur[0], piece))
        cur = None

    for raw in lines_of(path):
        l = raw.strip()
        if not l:
            continue
        m = PART.match(l)
        if m:
            flush(); part = m.group(1).upper(); started = True
            continue
        if JUNK.search(l) and not QSTART.match(l):
            if cur and started and not re.search(r'Note|Answer', l, re.I):
                continue
            flush() if re.search(r'Note|Answer|\*\*\*', l, re.I) else None
            continue
        q = QSTART.match(l)
        if q and int(q.group(1)) <= 30 and int(q.group(1)) not in nums_seen:
            flush(); started = True; nums_seen.add(int(q.group(1)))
            kind = 'short' if part == 'A' else 'long'
            rest = q.group(2)
            s = SUB.match(rest)
            cur = (kind, s.group(2) if s else rest)
            continue
        s = SUB.match(l)
        if s and started and cur is not None and s.group(1).lower() in 'abcde':
            kind = cur[0]
            flush(); cur = (kind, s.group(2))
            continue
        if cur is not None:
            cur = (cur[0], cur[1] + ' ' + l)
    flush()
    return out


def clean(t):
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'\*+\s*End\s*\*+.*$', '', t, flags=re.I)
    t = re.sub(r'\s*OU\s*-\s*\d{4}.*$', '', t)
    t = re.sub(r'\s*[\(\[]\s*\d+(\.\d+)?(\s*\+\s*\d+(\.\d+)?)*\s*(M|Marks?)?\s*[\)\]]', '', t, flags=re.I)
    t = re.sub(r'\s\d+(\.\d+)?\s*M\b\.?', '', t)
    t = re.sub(r'\s\d+(\s*\+\s*\d+)*\s*$', '', t)
    t = re.sub(r'[\s*@#]+$', '', t)
    t = re.sub(r'\s*[\(\[]\s*\d+(\.\d+)?\s*(\+\s*\d+\s*)?(M|Marks?)?\s*[\)\]]\s*$', '', t, flags=re.I)
    t = re.sub(r'\s+([?.,])', r'\1', t)
    t = t.strip(' .')
    return t[:1].upper() + t[1:] if t else t


STOP = set('''a an the of and or in on to for with by from its it is are be as at what how why which who whom
explain describe write discuss define give list enlist mention state elaborate outline illustrate comment
note notes short brief briefly detail details detailed about various different types type following neat labelled
labeled diagram diagrams suitable examples example significance any two three four five methods method
their your this that these those role write-up account principle principles'''.split())


def toks(t):
    w = re.findall(r'[a-z0-9]+', t.lower())
    w = [x[:-1] if len(x) > 4 and x.endswith('s') else x for x in w]
    return [x for x in w if x not in STOP and len(x) > 1]


def group(subject):
    items = []
    for p in subject['papers']:
        try:
            for kind, text in parts_of(p['file']):
                items.append({'text': text, 'kind': kind, 'session': p['session'], 'sort': p['sort']})
        except Exception as e:
            print('fail', p['file'], e, file=sys.stderr)
    df = collections.Counter()
    for it in items:
        it['t'] = set(toks(it['text']))
        df.update(it['t'])
    n = max(1, len(items))
    idf = {w: math.log(n / c) + 1 for w, c in df.items()}

    def sim(a, b):
        inter = a & b
        if not inter:
            return 0
        wa = sum(idf[w] for w in a); wb = sum(idf[w] for w in b); wi = sum(idf[w] for w in inter)
        return wi / min(wa, wb) * (wi / max(wa, wb)) ** 0.5

    clusters = []
    for it in sorted(items, key=lambda x: -x['sort']):
        if not it['t']:
            continue
        best, bs = None, 0
        for c in clusters:
            s = max(sim(it['t'], o['t']) for o in c)
            if s > bs:
                best, bs = c, s
        if best is not None and bs >= 0.55:
            best.append(it)
        else:
            clusters.append([it])
    res = []
    for c in clusters:
        sessions = []
        for o in c:
            if o['session'] not in sessions:
                sessions.append(o['session'])
        if len(sessions) < 2:
            continue
        def good(o):  # a complete question: not cut off, no stray numbers, not just a topic name
            t = o['text']
            return (not re.search(r'\b(of|and|the|in|on|for|with|to|a|an)$', t, re.I), not re.search(r'\d+\s*\+\s*\d+', t), len(t.split()) >= 4)
        rep = max(c, key=lambda o: (good(o), o['sort'], -abs(len(o['text']) - 90)))  # newest complete wording
        res.append({'q': rep['text'], 'kind': collections.Counter(o['kind'] for o in c).most_common(1)[0][0],
                    'times': len(sessions), 'sessions': sessions, 'variants': [o['text'] for o in c]})
    res.sort(key=lambda r: (-r['times'], r['kind'] != 'long'))
    return res, len(subject['papers']), len(items)


if __name__ == '__main__':
    m = json.load(open(sys.argv[1]))
    keys = sys.argv[3:] or [k for k, v in m.items() if len(v['papers']) >= 3]
    out = {}
    for k in keys:
        res, np, ni = group(m[k])
        out[k] = {'title': m[k]['title'], 'papers': np, 'parts': ni, 'repeated': res}
        print(f'{k}: {np} papers, {ni} question parts, {len(res)} repeated', file=sys.stderr)
    json.dump(out, open(sys.argv[2], 'w'), indent=1)
