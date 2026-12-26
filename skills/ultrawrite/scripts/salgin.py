#!/usr/bin/env python3
"""-DI/ek salgını kapısı. Kullanım: python3 salgin.py metin.txt  (çıkış 0 = geçti, 1 = kaldı)"""
import re, sys, statistics as st

KIP = [("mAktA", r"m[ae]kt[ae](d[ıi]r)?(l[ae]r)?$|m[ae]kt[ae]yd[ıi](l[ae]r)?$"),
       ("DI", r"[dt][ıiuü](m|n|k|n[ıiuü]z|l[ae]r)?$"),
       ("yor", r"[ıiuü]yor(um|sun|uz|sunuz|lar)?$")]
ISTISNA = {"şimdi", "kendi", "hadi", "haydi", "yedi", "kedi", "sahip", "ince"}
ULAC = re.compile(r"\w{2,}([ıiuü]p|[ae]r[ae]k|[ıiuü]nc[ae])$")

def kucuk(s):
    return s.replace("I", "ı").replace("İ", "i").lower()

def cumleler(p):
    p = re.sub(r"“[^”]*”|\"[^\"]*\"|«[^»]*»", " ", p)          # replik sayılmaz
    if re.match(r"\s*[—–-]\s", p):
        return []
    parca = re.split(r"(?<=[.!?…])\s+", p.strip())
    return [w for w in (re.findall(r"\w+(?:['’]\w+)?", kucuk(x)) for x in parca) if w]

def kip(w):
    if w in ISTISNA:
        return None
    return next((ad for ad, r in KIP if re.search(r, w)), None)

def seri(dizi, esik):
    n, onceki = 0, None
    for i, x in enumerate(dizi):
        n = n + 1 if x is not None and x == onceki else 1
        onceki = x
        if x is not None and n == esik:
            yield i

def denetle(metin):
    hata, uyari, tum = [], [], []
    for no, p in enumerate((x for x in metin.split("\n") if x.strip()), 1):
        c = cumleler(p)
        if not c:
            continue
        son = [s[-1] for s in c]
        k = [kip(w) for w in son]
        tum += [(no, x) for x in k]
        yer = f"paragraf {no}"
        if any(seri(["DI" if x == "DI" else None for x in k], 4)):
            hata.append(f"{yer}: 4+ cümle art arda -DI")
        if any(seri([w[-3:] if len(w) > 3 else None for w in son], 3)):
            hata.append(f"{yer}: 3+ cümle aynı ekle bitiyor")
        if "DI" in k and "yor" in k:
            hata.append(f"{yer}: -yor ile -DI karışmış (kipten kaçamak?)")
        if any(seri([s[0] for s in c], 3)):
            hata.append(f"{yer}: 3 cümle aynı sözcükle başlıyor")
        u = sum(bool(ULAC.search(w)) and w not in ISTISNA for s in c for w in s)
        if u >= 3 and u / len(c) > 0.6:
            hata.append(f"{yer}: zarf-fiil yığılması ({u} ulaç / {len(c)} cümle)")
        boy = [len(s) for s in c]
        if len(boy) >= 6 and st.pstdev(boy) / st.mean(boy) < 0.25:
            uyari.append(f"{yer}: cümle boyları tekdüze")
    for i in range(max(0, len(tum) - 7)):                        # paragraf bölerek kaçılmasın
        pencere = tum[i:i + 8]
        if sum(x == "DI" for _, x in pencere) >= 7:
            hata.append(f"paragraf {pencere[0][0]}-{pencere[-1][0]}: 8 cümlenin 7'si -DI")
            break
    if sum(x == "mAktA" for _, x in tum) >= 2:
        hata.append("-mAktA tekrarı")
    return hata, uyari

if __name__ == "__main__":
    hata, uyari = denetle(open(sys.argv[1], encoding="utf-8").read())
    for x in hata: print("HATA ", x)
    for x in uyari: print("UYARI", x)
    print("SALGIN: KALDI" if hata else "SALGIN: GEÇTİ", f"({len(hata)} hata)")
    sys.exit(1 if hata else 0)
