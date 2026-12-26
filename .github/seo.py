import re, pathlib
def edit(n, drop=(), sub=()):
    f=pathlib.Path(f"docs/{n}.html"); s=f.read_text()
    for p in drop:
        s,c=re.subn(r'<p\b[^>]*>(?:(?!</p>).)*?'+re.escape(p)+r'(?:(?!</p>).)*</p>\s*','',s,flags=re.S)
        assert c==1,(n,p,c)
    for a,b in sub:
        assert a in s,(n,a); s=s.replace(a,b,1)
    f.write_text(s)
Q=[("ultrawrite nedir?","Türkçe roman ve öykü yazımı için dokuz skill’lik bir aile. Çeviri kokan ve şablona düşen cümleleri yakalayıp yeniden yazdırır."),
("Hangi araçlarda çalışır?",'Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot, Grok Build, Claude uygulaması ve Manus. Adımlar <a href="kurulum.html">kurulum rehberinde</a>.'),
("Tek skill kurmak yeter mi?",'Hayır. Yönetici skill, diğer sekiz uzman olmadan eksik çalışır. Ayrıntılar <a href="skiller.html">skill sayfasında</a>.'),
("Türkçe metinde yapay zekâ izi nasıl anlaşılır?",'Çeviri kokan ad zincirleri, “sadece X değil, Y” kalıbı, art arda -maktadır ve klişe sözcükler sık görülür. Tek bir kalıp kanıt sayılmaz. <a href="slop.html">Örneklere bakın</a>.')]
faq='<section class="wrap blk" id="sss"><div class="yaprak"><i class="golge" aria-hidden="true"></i><div class="kagit pg"><span class="eyebrow">SSS</span><h2>Sık sorulan sorular</h2>'+"".join(f"<h3>{q}</h3><p>{a}</p>" for q,a in Q)+"</div></div></section>"
f=pathlib.Path("docs/index.html"); s=f.read_text()
s,c=re.subn(r'<section class="wrap blk"><p class="note"[^>]*>Dokuz skill, tek orkestrasyon.*?</section>\n','',s,flags=re.S); assert c==1
assert "</main>" in s; f.write_text(s.replace("</main>",faq+"\n</main>",1))
edit("kurulum",["Neden şimdi?","Ne olur eğer"],[("<h1>Dokuz klasörü","<h1>ultrawrite kurulumu: dokuz klasörü")])
edit("slop",["Ölçümler ultracheck/bolumler","Neden bu sayfa:","Büyük skill’lerin kuralları"],[("<h1>Sık görülen YZ izleri","<h1>Türkçe metinde sık görülen yapay zekâ izleri")])
edit("dayanak",["Kurallar nerede:","Büyük skill’lerin kuralları"],[('<p class="note">Ölçülmemiş iddia yok. Her kural bir kaynağa ya da teste bağlı.</p>\n</main>','</main>')])
edit("skiller",["Eksik yükleme:"],[("<h1>Bir yönetici, sekiz uzman.","<h1>Türkçe yazım için dokuz skill: bir yönetici, sekiz uzman.")])
