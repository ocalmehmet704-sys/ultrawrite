#!/usr/bin/env python3
"""Score -DI / suffix pile-up in Turkish prose (0-100, higher = more piled up).
Usage: python3 epidemic.py text.txt [--ref good_text.txt]
Morphology: zeyrek (https://pypi.org/project/zeyrek/, MIT AND Apache-2.0), based on Zemberek."""
import re, sys, logging
from functools import lru_cache
logging.disable(logging.WARNING)
try:
    import zeyrek
    M = zeyrek.MorphAnalyzer()
except Exception as e:
    print(f"EPIDEMIC: COULD NOT RUN (pip install -r requirements.txt) {e}")
    sys.exit(2)

@lru_cache(maxsize=None)
def analyze(w):
    r = M.analyze(w)
    r = r[0] if r and isinstance(r[0], list) else r
    return tuple(str(a).split("] ")[-1] for a in r)

def ratio(w, pattern):            # share of analyses that match: ambiguous words count partially
    a = analyze(w)
    p = sum(bool(re.search(pattern, x)) for x in a) / len(a) if a else 0
    return 1.0 if p == 1 else 0.5 if p > 0 else 0.0

DI = r":Past\b(?!Part)"
MAKTA = r"m[ae]kt[ae]:Prog2"
YOR = r":Prog1(?!.*:Past)"
CONVERB = r":(AfterDoingSo|ByDoingSo|When|While)\b"

def sentences(p):
    p = re.sub(r"“[^”]*”|\"[^\"]*\"|«[^»]*»", " ", p)
    if re.match(r"\s*[—–-]\s", p):
        return []
    p = p.replace("I", "ı").replace("İ", "i").lower()
    return [w for w in (re.findall(r"\w+", x) for x in re.split(r"(?<=[.!?…])\s+", p.strip())) if w]

def score(p):
    c = sentences(p)
    if len(c) < 3:
        return None
    di = [ratio(s[-1], DI) for s in c]
    run = longest = 0
    for d in di:
        run = run + d if d else 0
        longest = max(longest, run)
    reasons = {}
    def add(name, x):
        if x > 0: reasons[name] = round(x)
    add("consecutive -DI", min(45, (longest - 2) * 15))
    add("-DI ratio", (sum(di) / len(c) - 0.6) * 75 if len(c) >= 4 else 0)
    openings = [s[0] for s in c]
    add("same opening", 15 if any(openings[i] == openings[i+1] == openings[i+2] for i in range(len(c)-2)) else 0)
    u = sum(ratio(w, CONVERB) for s in c for w in s)
    add("converbs", min(30, (u / len(c) - 0.6) * 40) if u >= 3 else 0)
    add("-mAktA", 25 if sum(ratio(s[-1], MAKTA) > 0 for s in c) >= 2 else 0)
    add("-yor/-DI mix", 10 if any(ratio(s[-1], YOR) == 1 for s in c) and any(d == 1 for d in di) else 0)
    return min(100, sum(reasons.values())), reasons

def score_file(path):
    ps = [x for x in open(path, encoding="utf-8").read().split("\n") if x.strip()]
    return [(i, r) for i, r in ((i, score(p)) for i, p in enumerate(ps, 1)) if r]

def average(r):
    return round(sum(x[1][0] for x in r) / len(r)) if r else None

if __name__ == "__main__":
    r = score_file(sys.argv[1])
    for i, (points, why) in r:
        if points: print(f"paragraph {i}: {points}/100 {why}")
    extra = ""
    if "--ref" in sys.argv:
        extra = f" | reference: {average(score_file(sys.argv[sys.argv.index('--ref') + 1]))}/100"
    print(f"EPIDEMIC SCORE: {average(r)}/100{extra}" if r else "EPIDEMIC: no scorable paragraph (needs 3+ sentences)")
