"""Extract question parts from OU paper PDFs and group repeated ones per subject.
Usage: python extract.py map.json out.json [subject-key ...]"""
import json, math, re, sys, collections
import fitz

QSTART = re.compile(r'^\s*(\d{1,2})\s*(?:[.)]|(?=\(\s*[a-e]\s*\)))\s*(.*)$')
SUB = re.compile(r'^\s*\(?([a-e]|i{1,3}|iv)\)\s*(.*)$', re.I)
PART = re.compile(r'^\s*PART\s*[-–:]?\s*([ABC])\b', re.I)
JUNK = re.compile(r'(OU\s*-\s*1701|Library|G\.?\s*Pulla Reddy|HYDERABAD|Code No|FACULTY OF|Examination|Subject\s*:|Time\s*:|Max\.?\s*Marks|Note\s*:|Answer (any|all)|carry equal|^\*+$|\(\s*\d+\s*[x×]\s*\d+\s*=\s*\d+\s*Marks?\s*\))', re.I)


OCR_DIR = '.cache/ocr'


def ocr_page(page):
    """Scanned papers have no text: render the page and read it with tesseract."""
    import subprocess, tempfile, os
    with tempfile.TemporaryDirectory() as td:
        img = os.path.join(td, 'p.png')
        page.get_pixmap(dpi=220, colorspace=fitz.csGRAY).save(img)
        r = subprocess.run(['tesseract', img, '-', '--psm', '4', '-l', 'eng'], capture_output=True, text=True)
        return r.stdout


def lines_of(path):
    import os, hashlib
    doc = fitz.open(path)
    text = [p.get_text() for p in doc]
    if sum(len(t.split()) for t in text) >= 40 * len(doc):
        return [l for t in text for l in t.splitlines()], False
    os.makedirs(OCR_DIR, exist_ok=True)  # a scan: read it once, keep the text
    cache = os.path.join(OCR_DIR, os.path.basename(path) + '.txt')
    if os.path.exists(cache):
        return open(cache).read().splitlines(), True
    out = '\n'.join(ocr_page(p) for p in doc)
    open(cache, 'w').write(out)
    return out.splitlines(), True


def parts_of(path):
    """([(kind, text)], is_scan): kind = 'short' (Part A, 2 marks) or 'long'."""
    out, cur, part, started = [], None, None, False
    lines, scan = lines_of(path)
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

    for raw in lines:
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
    if len(out) < 6:  # numbers unreadable (scans): find questions by their opening word instead
        out = parts_by_verb(lines)
    return out, scan


STARTERS = r'(?:explain|define|derive|discuss|describe|state|write|what|how|why|which|differentiate|distinguish|compare|obtain|mention|prove|find|solve|show|calculate|determine|evaluate|verify|give|list|enlist|comment|classify|illustrate|elaborate|outline|enumerate|justify|analy[sz]e|design|construct|draw|sketch|apply|identify|name|define|briefly|with|using|let|if|a|an|the)'
START = re.compile(r'^\W{0,8}(?:[\w\d]{1,2}[\W_]{1,4})?(?:\W*)(' + STARTERS + r')\b', re.I)
NOISE = re.compile(r'https?:|www\.|\.com|osmania|Code No|FACULTY|Examination|Max\.? ?Marks|Time:|^Note|Answer|compulsory|Subject:|^\W*\**\W*$', re.I)
SOFT = {'with', 'using', 'let', 'if', 'a', 'an', 'the'}


def parts_by_verb(lines):
    out, cur = [], None
    started = False

    def flush():
        nonlocal cur
        if cur:
            t = clean(cur)
            if len(t.split()) >= 3 and re.search(r'[a-z]', t):
                out.append(('long', t))
        cur = None

    for raw in lines:
        l = raw.strip()
        if not l or NOISE.search(l):
            if NOISE.search(l) and cur and not re.search(r'\d', l):
                flush()
            continue
        m = START.match(l)
        # a soft starter (a, the, with...) only opens a question at the very start of a line, after a number or letter
        if m and (m.group(1).lower() not in SOFT or re.match(r'^\W{0,4}(?:[\w\d]{1,2}[\W_]{1,3})?' + m.group(1), l, re.I)):
            flush(); started = True
            cur = l[m.start(1):]
        elif started and cur is not None:
            cur += ' ' + l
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


def scan_tidy(t):
    """Scans leave stray marks at the end of a line ("ont", "vv", "2 1", "\\ ree"): cut tokens that are not words."""
    toks = t.split()
    while toks:
        w = re.sub(r'[^A-Za-z0-9]', '', toks[-1])
        if len(w) <= 2 and not toks[-1].endswith(('?', '.')) or (len(w) == 3 and w.lower() not in DICT and VOCAB[w.lower()] < 2):
            toks.pop()
        else:
            break
    return re.sub(r'[\s,;:\-_]+$', '', ' '.join(toks))


_parts = {}
VOCAB = collections.Counter()  # how often each word appears in every paper of every subject


def parts_cached(path):
    if path not in _parts:
        try:
            _parts[path] = parts_of(path)
        except Exception as e:
            print('fail', path, e, file=sys.stderr)
            _parts[path] = ([], False)
    return _parts[path]


def _dictionary():
    import os
    words = set()
    for f in ('/usr/share/dict/words', '/usr/share/dict/propernames'):
        if os.path.exists(f):
            words |= {w.strip().lower() for w in open(f, errors='ignore')}
    return words


DICT = _dictionary()


def words_ok(t):
    """Scans read with typos ("Explaifnthe actors"). A real word is in the English word list or turns up in
    at least two papers (technical terms: Meissner, qubit); a typo is neither."""
    return all(w in DICT or w.rstrip('s') in DICT or VOCAB[w] >= 2 for w in re.findall(r'[a-z]{3,}', t.lower()))


def group(subject):
    items = []
    for p in subject['papers']:
        parts, scan = parts_cached(p['file'])
        for kind, text in parts:
            if scan:
                text = scan_tidy(text)
                if len(text.split()) < 3 or re.match(r'(answer|note|time|max)\b', text, re.I) or sum(c.isalpha() for c in text) < 0.75 * len(text.replace(' ', '')):
                    continue
            items.append({'text': text, 'kind': kind, 'session': p['session'], 'sort': p['sort'], 'scan': scan})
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
        return wi / (wa + wb - wi)  # weighted Jaccard: both questions must be mostly the same words (a short phrase inside a longer question is not a match)

    clusters = []
    for it in sorted(items, key=lambda x: -x['sort']):
        if not it['t']:
            continue
        best, bs = None, 0
        for c in clusters:
            sims = [sim(it['t'], o['t']) for o in c]
            # the same question, not just a similar one: close to the group's first member AND to the group on average
            # (comparing with any one member lets a group drift: "bones of the skeleton" ended up with "parasympathetic system")
            if sims[0] >= 0.5 and sum(sims) / len(sims) >= 0.45 and sims[0] > bs:
                best, bs = c, sims[0]
        if best is not None:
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
        shown = [o for o in c if good(o)[0] and words_ok(o['text'])]
        if not shown:
            continue  # only misread wordings: counted, not shown
        rep = max(shown, key=lambda o: (not o['scan'], good(o), o['sort'], -abs(len(o['text']) - 90)))  # newest clean wording, text over scan
        res.append({'q': rep['text'], 'kind': collections.Counter(o['kind'] for o in c).most_common(1)[0][0],
                    'times': len(sessions), 'sessions': sessions, 'variants': [o['text'] for o in c]})
    res.sort(key=lambda r: (-r['times'], r['kind'] != 'long'))
    return res, len(subject['papers']), len(items)


if __name__ == '__main__':
    m = json.load(open(sys.argv[1]))
    keys = sys.argv[3:] or [k for k, v in m.items() if len(v['papers']) >= 3]
    out = {}
    for k in m:  # vocabulary from every paper, so a word seen across many papers counts as real
        for p in m[k]['papers']:
            for _, text in parts_cached(p['file'])[0]:
                VOCAB.update(re.findall(r'[a-z]{3,}', text.lower()))
    for k in keys:
        res, np, ni = group(m[k])
        out[k] = {'title': m[k]['title'], 'papers': np, 'parts': ni, 'repeated': res}
        print(f'{k}: {np} papers, {ni} question parts, {len(res)} repeated', file=sys.stderr)
    json.dump(out, open(sys.argv[2], 'w'), indent=1)
