#!/usr/bin/env python3
"""-DI/ek yığılması puanı (0-100, yüksek = daha yığılmış). python3 salgin.py metin.txt [--ref iyi_metin.txt]
Ek çözümleme: zeyrek (https://pypi.org/project/zeyrek/, MIT AND Apache-2.0), Zemberek'e dayanır."""
import re, sys, logging
from functools import lru_cache
logging.disable(logging.WARNING)
try:
    import zeyrek
    M = zeyrek.MorphAnalyzer()
except Exception as e:
    print(f"SALGIN: ÇALIŞTIRILAMADI (pip install -r requirements.txt) {e}")
    sys.exit(2)

@lru_cache(maxsize=None)
def coz(w):
    r = M.analyze(w)
    r = r[0] if r and isinstance(r[0], list) else r
    return tuple(str(a).split("] ")[-1] for a in r)

def oran(w, desen):            # çözümlerin kaçı uyuyor: belirsiz sözcük kısmi sayılır
    a = coz(w)
    p = sum(bool(re.search(desen, x)) for x in a) / len(a) if a else 0
    return 1.0 if p == 1 else 0.5 if p > 0 else 0.0

DI = r":Past\b(?!Part)"
MAKTA = r"m[ae]kt[ae]:Prog2"
YOR = r":Prog1(?!.*:Past)"
ULAC = r":(AfterDoingSo|ByDoingSo|When|While)\b"

def cumleler(p):
    p = re.sub(r"“[^”]*”|\"[^\"]*\"|«[^»]*»", " ", p)
    if re.match(r"\s*[—–-]\s", p):
        return []
    p = p.replace("I", "ı").replace("İ", "i").lower()
    return [w for w in (re.findall(r"\w+", x) for x in re.split(r"(?<=[.!?…])\s+", p.strip())) if w]

def puanla(p):
    c = cumleler(p)
    if len(c) < 3:
        return None
    di = [oran(s[-1], DI) for s in c]
    seri = en = 0
    for d in di:
        seri = seri + d if d else 0
        en = max(en, seri)
    nedenler = {}
    def ekle(ad, x):
        if x > 0: nedenler[ad] = round(x)
    ekle("art arda -DI", min(45, (en - 2) * 15))
    ekle("-DI oranı", (sum(di) / len(c) - 0.6) * 75 if len(c) >= 4 else 0)
    ilk = [s[0] for s in c]
    ekle("aynı başlangıç", 15 if any(ilk[i] == ilk[i+1] == ilk[i+2] for i in range(len(c)-2)) else 0)
    u = sum(oran(w, ULAC) for s in c for w in s)
    ekle("zarf-fiil", min(30, (u / len(c) - 0.6) * 40) if u >= 3 else 0)
    ekle("-mAktA", 25 if sum(oran(s[-1], MAKTA) > 0 for s in c) >= 2 else 0)
    ekle("-yor/-DI karışık", 10 if any(oran(s[-1], YOR) == 1 for s in c) and any(d == 1 for d in di) else 0)
    return min(100, sum(nedenler.values())), nedenler

def metin(yol):
    ps = [x for x in open(yol, encoding="utf-8").read().split("\n") if x.strip()]
    return [(i, r) for i, r in ((i, puanla(p)) for i, p in enumerate(ps, 1)) if r]

def ortalama(r):
    return round(sum(x[1][0] for x in r) / len(r)) if r else None

if __name__ == "__main__":
    r = metin(sys.argv[1])
    for i, (puan, neden) in r:
        if puan: print(f"paragraf {i}: {puan}/100 {neden}")
    ek = ""
    if "--ref" in sys.argv:
        ek = f" | referans: {ortalama(metin(sys.argv[sys.argv.index('--ref') + 1]))}/100"
    print(f"SALGIN PUANI: {ortalama(r)}/100{ek}" if r else "SALGIN: puanlanacak paragraf yok (en az 3 cümle)")
