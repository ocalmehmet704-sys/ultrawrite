## Epidemics: -DI ve ek salgını

`-DI` anlatının temel zamanıdır; art arda gelmesi tek başına kusur değildir. Kusur, sahnenin eylem dökümüne dönmesidir: yaptı, etti, gitti, baktı. Aynı şey her ek için geçerlidir (-yordu, -mIştI, -ArAk, -Ip).

### Yazmadan önce
Sahnede neyin değiştiğini tek cümleyle belirle. Bunu etkilemeyen hareketi yazma.

### Yeniden kurma yolları
Yalnız zarf-fiile yüklenme; o da salgın olur.
- Sıradan hareketi atla, okur tamamlar.
- Özneyi değiştir: ev, koku, nesne de cümle kursun.
- Eylem yerine görüleni yaz: “Masada bir zarf.”
- Repliğe yer aç.
- Araya engel koy; döküm olaya dönsün.
- Cümleleri yalnız aralarında gerçek bir ilişki varsa bağla (-ken, -ınca, -dığı için, ama, de).

Döküm: “Eve girdi. Mutfağa yürüdü. Ocağı gördü. Korktu.”
Yeniden: “Ev gaz kokuyordu. Ocağın dördüncü gözü sonuna kadar açık, alev yok. “Anne?” Ses gelmedi.”

### Yazdıktan sonra
Komut çalıştırabiliyorsan aşağıdakini metin dosyasında çalıştır (`python3 salgin.py metin.txt`). Çalıştıramıyorsan paragraf paragraf cümle sonlarını alt alta yazıp say.

```python
import re, sys
t = open(sys.argv[1], encoding="utf-8").read()
DI = re.compile(r"[dt][ıiuü](m|n|k|n[ıiuü]z|l[ae]r)?$")
for p in t.split("\n"):
    s = [x for x in re.split(r"(?<=[.!?…])\s+", p.strip()) if x]
    e = [re.sub(r"\W+$", "", x).lower() for x in s]
    for ad, ayni, esik in (("-DI", lambda i: bool(DI.search(e[i])), 4),
                           ("aynı ek", lambda i: i > 0 and e[i][-3:] == e[i-1][-3:], 2)):
        n = 0
        for i in range(len(e)):
            n = n + 1 if ayni(i) else 0
            if n == esik:
                print(f"{ad} yığılması: {p[:80]}")
```

İşaret hüküm değildir: tempo için bilerek kurulmuşsa bırak. Değilse o paragrafı baştan kur; yalnız ek değiştirerek yamama, sırf çeşit olsun diye kip değiştirme. Eşikler (4 cümle) ölçülmüş değil, başlangıç değeridir.
