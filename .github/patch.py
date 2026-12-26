import re, pathlib
d=pathlib.Path("skills/ultrawrite")
f=d/"bolumler/03-civi-kurallar.md"; s=f.read_text()
yeni='''### 2. -DI ve ek salgını yok: yığılmayı ekle yamama, sahneyi yeniden kur.
- Yanlış: "Eve girdi. Mutfağa yürüdü. Ocağı gördü. Korktu." → Doğru: "Ev gaz kokuyordu. Ocağın gözü açık, alev yok. 'Anne?'"
- Not: art arda iki -DI kusur değildir. Ayrıntı ve denetim: `bolumler/epidemics.md`.
- Ref: **ultragrammar**

'''
s,c=re.subn(r"### 2\. -DI zinciri yok.*?(?=### 3\.)",lambda m:yeni,s,flags=re.S); assert c==1; f.write_text(s)
f=d/"SKILL.md"; s=f.read_text()
for a,b in [("8. `bolumler/08-kanit-duzeyleri.md`\n","8. `bolumler/08-kanit-duzeyleri.md`\n9. `bolumler/epidemics.md`\n"),
            ("- `bolumler/08-kanit-duzeyleri.md` — Kanıt düzeyleri\n","- `bolumler/08-kanit-duzeyleri.md` — Kanıt düzeyleri\n- `bolumler/epidemics.md` — -DI ve ek salgını\n")]:
    assert a in s; s=s.replace(a,b,1)
f.write_text(s)
