"""Locate evidence text in tong.pdf and emit normalized highlight rects (per line) as regions.js."""
import pdfplumber, re, json, unicodedata
pdf = pdfplumber.open('/home/claude/c3/tong.pdf')
PW, PH = pdf.pages[0].width, pdf.pages[0].height
WORDS = {}
def words(p):
    if p not in WORDS:
        ws = pdf.pages[p-1].extract_words(use_text_flow=True, keep_blank_chars=False, extra_attrs=[])
        WORDS[p] = ws
    return WORDS[p]
def norm(s):
    s = unicodedata.normalize('NFKC', s).replace('\xad', '').lower()
    return re.sub(r'[^a-z0-9]', '', s)
def stream(p):
    ws = words(p); buf = ''; owner = []
    for i, w in enumerate(ws):
        t = norm(w['text']); buf += t; owner += [i]*len(t)
    return buf, owner
def find(p, text, after=0):
    buf, owner = stream(p); n = norm(text)
    k = buf.find(n, after)
    if k < 0: raise SystemExit(f'NOT FOUND p{p}: {text!r}')
    return k, k+len(n), owner
def rects_from(p, idxs, top=None, bot=None):
    ws = words(p); idxs = sorted(set(idxs))
    if top is not None: idxs = [i for i in idxs if ws[i]['top'] >= top-1 and ws[i]['bottom'] <= bot+1]
    # split into column groups: a new group starts when text jumps back up the page
    groups = [[idxs[0]]]
    for i in idxs[1:]:
        prev = ws[groups[-1][-1]]
        if ws[i]['top'] < prev['top'] - 20: groups.append([i])
        else: groups[-1].append(i)
    out = []
    for g in groups:
        G = [ws[i] for i in g]
        x0 = min(w['x0'] for w in G); x1 = max(w['x1'] for w in G)
        t0 = min(w['top'] for w in G); b1 = max(w['bottom'] for w in G)
        first, last = ws[g[0]], ws[g[-1]]
        cand = [w for w in ws if w['top'] >= t0-1 and w['bottom'] <= b1+1 and w['x0'] >= x0-1 and w['x1'] <= x1+1]
        lines = []
        for w in sorted(cand, key=lambda w: (w['top'], w['x0'])):
            for L in lines:
                if abs(L['top']-w['top']) < 2.5: break
            else:
                L = {'ws': [], 'top': w['top']}; lines.append(L)
            L['ws'].append(w)
        for n, L in enumerate(lines):
            W_ = L['ws']
            if n == 0: W_ = [w for w in W_ if w['x0'] >= first['x0']-0.5]
            if n == len(lines)-1: W_ = [w for w in W_ if w['x1'] <= last['x1']+0.5]
            if not W_: continue
            a = min(w['x0'] for w in W_); b = max(w['x1'] for w in W_)
            tp = min(w['top'] for w in W_); bt = max(w['bottom'] for w in W_)
            out.append([p, r4((a-2)/PW), r4((tp-1.5)/PH), r4((b-a+4)/PW), r4((bt-tp+3)/PH)])
    return out
def r4(v): return round(v, 4)
def loc(p, text, end=None):
    """text, or start..end span; returns list of [p,x,y,w,h]"""
    if end is None:
        a, b, owner = find(p, text)
        idx = owner[a:b]
        ws = words(p)
        return rects_from(p, idx)
    a, _, owner = find(p, text)
    _, b, _ = find(p, end, a)
    idx = owner[a:b]; ws = words(p)
    top = ws[owner[a]]['top']; bot = ws[owner[b-1]]['bottom']
    return rects_from(p, idx, top, bot)
def box(p, x0, y0, x1, y1):
    return [[p, r4(x0/PW), r4(y0/PH), r4((x1-x0)/PW), r4((y1-y0)/PH)]]

R = {}
# ---- element quotes (keys e#:letter)
Q = {
 'e1:أ': (1, 'Design: A descriptive qualitative study.'),
 'e1:ب': (2, 'This method follows the principles of naturalistic inquiry'),
 'e2:أ': (2, 'an in-depth understanding of the facilitators and barriers to digital education is needed'),
 'e2:ب': (2, 'qualitative studies of digital learning for undergraduate nursing students in China are lacking.'),
 'e3:أ': (1, 'explore the digital learning experiences of undergraduate nursing students'),
 'e3:ب': (2, 'How do nursing students experience and feel about digital learning?'),
 'e3:ج': (2, 'What do nursing students do with digital learning?'),
 'e3:د': (2, 'What factors influence nursing students’ digital learning outcomes?'),
 'e4:أ': (2, 'This method follows the principles of naturalistic inquiry'),
 'e4:ب': (2, 'without predetermined variables and theoretical assumptions'),
 'e4:ج': (2, 'aims to describe a participant’s experience through daily language'),
 'e5:أ': (2, 'Maximum variation purposive sampling was utilized'),
 'e5:ب': (2, 'to obtain broad insights and rich information'),
 'e5:ج': (2, 'at least one year of digital learning experience'),
 'e5:د': (2, 'Twenty-nine potential participants were contacted, and twenty-six students agreed'),
 'e5:هـ': (3, 'All participants had more than two years of digital learning experience'),
 'e6:ب': (3, 'via Tencent Conference video or voice calls'),
 'e6:ج': (3, 'three additional people were interviewed until no new themes emerged'),
 'e6:د': (3, 'two researchers collected and transcribed all data to guarantee uniformity'),
 'e7:أ': (3, 'conventional content analysis methods and hand coded'),
 'e7:ب': (3, 'Data collection and analysis in this study were carried out simultaneously'),
 'e7:ج': (3, 'an expert in qualitative nursing research was consulted to achieve harmonization'),
 'e8:أ': (2, 'approved by the Medical Ethics Committee of Capital Medical University'),
 'e8:ب': (2, 'were free to withdraw at any time'),
 'e8:ج': (2, 'stored on password-protected computers and USB sticks'),
 'e9:أ': (3, 'A total of 3 themes and 10 sub-themes emerged in this study'),
 'e9:ب': (3, 'each theme is reported in the original words of the participants'),
 'e9:ج': (5, 'Approximately half of the participants from each university preferred recorded lectures'),
 'e9:د': (7, 'About a third of respondents said this is unfair'),
 'e10:أ': (7, 'the study design and sampling strategy may limit the scope of the study'),
 'e10:ب': (7, 'Voice interviews were limited in observing non-verbal information'),
 'e10:ج': (6, 'helps to bridge the gap between theory and practice'),
 'e10:د': (7, 'Open online courses have significantly reduced the differences in the level of teachers'),
}
for k, (p, t) in Q.items(): R[k] = loc(p, t)
R['e6:أ'] = loc(2, 'based on the purpose') + loc(3, 'of the study, the literature review, and suggestions from nursing experts')

# ---- identification card (p1)
R['card:title'] = loc(1, 'Nursing students’ experiences of digital learning in Chinese higher', 'A descriptive qualitative study')
R['card:authors'] = loc(1, 'Ling Tong', 'School of Nursing, Capital Medical University, Beijing 100069, China')
_x = [w for w in words(1) if w['text'].startswith('Xiao') and w['top'] < 250]
if _x:
    r = R['card:authors'][0]; r[3] = r4((_x[0]['x1']+2)/PW - r[1])
R['card:journal'] = loc(1, 'Nurse Education Today 144 (2025) 106454')[:1]
R['card:dates'] = loc(1, 'Received 24 June 2024', 'Available online 11 October 2024')
R['card:design'] = loc(1, 'Design: A descriptive qualitative study.') + loc(2, 'Nursing students’ experiences of digital learning were explored', '(Sandelowski, 2000).')
R['card:method'] = loc(1, 'Method: Semi-structured online interviews', 'used to analyze the data.')
R['card:funding'] = loc(7, 'Research for', '(No. 2022MU082).')
R['card:kw'] = loc(1, 'Keywords:', 'China')
R['card:doi'] = loc(1, 'https://doi.org/10.1016/j.nedt.2024.106454')

# ---- traits (part 1 list)
TR = [(3, 'via Tencent Conference video or voice calls'), (3, 'two researchers collected and transcribed all data'),
      (2, 'describe a participant’s experience through daily language'),
      (3, 'Data collection and analysis in this study were carried out simultaneously'),
      (2, 'What factors influence nursing students’ digital learning outcomes?'),
      (3, 'the data analysis was conducted through the same lens'), (5, 'six universities in three cities in China')]
for i, (p, t) in enumerate(TR): R[f'trait:{i}'] = loc(p, t)

# ---- Table 1 rows
G = [('How many digital learning experiences', 'tell me more about them?'),
     ('Do you have any experiences or thoughts', 'level of difficulty appropriate?)'),
     ('What factors influence your performance', 'self-management skills)'),
     ('How do you rate your learning performance', 'effectiveness in digital learning?'),
     ('What measures could improve', 'classmates, etc.)'),
     ('Do you have any suggestions or expectations', 'today’s discussion?)')]
for i, (a, b) in enumerate(G):
    rs = loc(2, a, b)
    y0 = min(r[2] for r in rs); y1 = max(r[2]+r[4] for r in rs)
    nums = [w for w in words(2) if w['text'] == str(i+1) and w['x0'] < 330 and w['x0'] > 300 and w['top'] > 560]
    x0 = (nums[0]['x0']-4)/PW if nums else rs[0][1]
    x1 = max(r[1]+r[3] for r in rs)
    R[f'guide:{i}'] = [[2, r4(x0), r4(y0), r4(x1-x0), r4(y1-y0)]]
_gx = min(R[f'guide:{i}'][0][1] for i in range(6)); _gr = max(R[f'guide:{i}'][0][1]+R[f'guide:{i}'][0][3] for i in range(6))
for i in range(6): R[f'guide:{i}'][0][1] = _gx; R[f'guide:{i}'][0][3] = r4(_gr-_gx)
R['guide:table'] = loc(2, 'Table 1', 'Semi-structured interview guide for digital learning.')

# ---- analysis stages (p3)
ST = ['repeatedly read the interview data to immerse themselves in the data',
      'conducted open coding separately to mark critical concepts and points',
      'remove duplicates of the same open-ended codes and integrate similar ones',
      'grouped the integrated open codes into subcategories and categories',
      'defined subthemes and themes based on the formed subcategories and categories']
for i, t in enumerate(ST): R[f'stage:{i}'] = loc(3, t)

# ---- Table 2 rows (p3)
ws = words(3)
srow = {w['text']: w for w in ws if re.fullmatch(r'S\d+', w['text']) and w['x0'] > 300 and w['top'] < 340}
right = max(w['x1'] for w in ws if 300 < w['x0'] and 75 < w['top'] < 340)
for s, w in srow.items():
    R[f'tbl2:{s}'] = box(3, w['x0']-3, w['top']-1.6, right+3, w['bottom']+1.6)
hdr = [w for w in ws if w['text'] == 'Table' and w['x0'] > 300]
R['tbl2:all'] = box(3, (hdr[0]['x0']-3) if hdr else 300, hdr[0]['top']-2 if hdr else 60, right+3, srow['S26']['bottom']+2)

# ---- Figure 1 (p4, image; boxes measured from the rendered figure at 200 dpi)
FIG_T = [(70.2, 96.0, 190.0, 113.5), (236.8, 96.0, 356.3, 113.5), (384.7, 96.0, 545.2, 113.5)]
FIG_S = [(43.2, 122.0, 98.6, 141.0), (102.6, 122.0, 158.0, 141.0), (161.6, 122.0, 210.2, 141.0),
         (224.9, 122.0, 252.3, 141.0), (256.2, 122.0, 297.3, 141.0), (301.2, 122.0, 335.1, 141.0), (339.0, 122.0, 370.7, 141.0),
         (395.5, 122.0, 436.6, 141.0), (440.5, 122.0, 489.1, 141.0), (493.4, 122.0, 551.7, 141.0)]
R['fig:root'] = box(4, 212.7, 56.5, 380.4, 77.5)
for a, b in enumerate(FIG_T): R[f'fig:t{a}'] = box(4, b[0]-1, b[1]-1, b[2]+1, b[3]+1)
SUBIDX = [(0, 0), (0, 1), (0, 2), (1, 0), (1, 1), (1, 2), (1, 3), (2, 0), (2, 1), (2, 2)]
for (a, b), c in zip(SUBIDX, FIG_S): R[f'fig:s{a}-{b}'] = box(4, c[0]-1, c[1]-1, c[2]+1, c[3]+1)

# theme headings + subtheme headings, authors' claims, participant quotes
TH = [(3, '3.2.1. Positive digital learning experience'), (4, '3.2.2. Negative digital learning experience'), (5, '3.2.3. Barriers to digital learning perception of students')]
for a, (p, t) in enumerate(TH): R[f'head:t{a}'] = loc(p, t)
SUB = {
 (0, 0): (3, '3.2.1.1. Personalized learning experience.', 3, 'Online learning is more responsive to learners’ learning needs', 3, 'One of the benefits of online learning is the ability to replay.'),
 (0, 1): (3, '3.2.1.2. Sharing the resources of top teachers.', 3, 'helped to make education more equitable and accessible', 3, 'I would not be able to study these courses in face-to-face classes at my school.'),
 (0, 2): (4, '3.2.1.3. Digital technology sparks interest.', 4, 'Digital technologies have revolutionized nursing education', 4, 'much more fun and effective than just practicing with models'),
 (1, 0): (4, '3.2.2.1. Digital loneliness.', 4, 'Digital loneliness in online learning is mainly due to the lack of face-to-face interaction, social contact, and teacher care', 4, 'you just do not feel that the teacher cares about you.'),
 (1, 1): (4, '3.2.2.2. Unfair learning behavior.', 4, 'hinders the development of student’s independent thinking and problem-solving skills', 4, 'the teacher does not care if there is plagiarism or not.'),
 (1, 2): (4, '3.2.2.3. Information overload.', 4, 'the abundance of resources and difficulty making choices become significant challenges', 4, 'Over-resourcing can give me the illusion that I have mastered the content'),
 (1, 3): (4, '3.2.2.4. Conceptual ambiguity.', 5, 'leaves students with a vague concept of digital literacy', 5, 'They have basically gotten to grips with the functionality of these teaching software'),
 (2, 0): (5, '3.2.3.1. Missing synchronization.', 5, 'the reasons for the lack of synchronization between the content of online courses and the updating of teaching materials', 5, None),
 (2, 1): (5, '3.2.3.2. Mechanized online teaching.', 5, 'Digital teaching platforms could limit teachers’ scope for innovation', 5, 'some teachers just read PPTs, which is not comparable to offline classes.'),
 (2, 2): (5, '3.2.3.3. Lack of regulatory and evaluation standards.', 5, 'Digital teaching in Chinese higher education started late', 5, 'the online courses do not have clear evaluation criteria.'),
}
for (a, b), (hp, ht, cp, ct, qp, qt) in SUB.items():
    R[f'head:s{a}-{b}'] = loc(hp, ht)
    R[f'claim:s{a}-{b}'] = loc(cp, ct)
    R[f'q:s{a}-{b}'] = loc(qp, qt) if qt else loc(5, 'our textbook is now in its 7th edition') + loc(5, 'still in its 6th edition')
# reconstruction path quotes
R['path:0'] = R['q:s0-0']; R['path:1'] = R['q:s1-0']

# ---- matrix rows (index-aligned with MATRIX in data.js; None = not reported)
MX = [(2, 'The study protocol was approved', '(approval # Z2023SY118).'),
      (2, 'All participants volunteered for the study, were free to withdraw at any time', None),
      (2, 'voluntarily signed an informed consent form before data collection', None),
      (2, 'kept confidential and anonymous', None),
      (2, 'stored on password-protected computers and USB sticks', None),
      None,
      (3, 'the two researchers conducted open coding separately', None),
      (3, 'an expert in qualitative nursing research was consulted to achieve harmonization', None),
      (3, 'The final sample size was saturated', 'data collection was stopped.'),
      (3, 'Data collection and analysis in this study were carried out simultaneously', None),
      (3, 'each theme is reported in the original words of the participants', None),
      (3, 'Twenty-six undergraduate nursing students participated in this study, identified by codes S1-S26.', None),
      (3, 'translated into English by the authors', None),
      None, None, None, None, None]
for i, m in enumerate(MX):
    if m: R[f'mx:{i}'] = loc(m[0], m[1], m[2]) if m[2] else loc(m[0], m[1])
R['mx:11'] += R['tbl2:all']

# ---- lessons to keep
R['keep:0'] = R['e1:ب'] + R['e4:ب']
R['keep:1'] = loc(3, 'In the first step, the two researchers repeatedly read', 'to achieve harmonization.')
R['keep:2'] = R['e5:د'] + R['tbl2:all']
R['keep:3'] = R['e10:ب']
R['keep:4'] = R['q:s0-0']

open('/home/claude/c3/regions.js', 'w', encoding='utf-8').write('const REG=' + json.dumps(R, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(R), 'regions')
for k in ['e6:أ', 'guide:2', 'card:title', 'tbl2:S1', 'mx:0', 'keep:1', 'claim:s2-0']:
    print(k, R[k][:3])
