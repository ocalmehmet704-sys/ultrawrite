import re, json, html, pathlib
B="https://ocalmehmet704-sys.github.io/ultrawrite/"
P={
"index":("ultrawrite — Türkçe roman ve öykü yazımı için Claude skill’leri","Türkçe roman ve öykü yazarken çeviri kokusunu ve yapay zekâ şablonunu kıran dokuz skill. Claude Code, Cursor, Codex ve Gemini CLI ile kullanılır.","Ana sayfa"),
"skiller":("Türkçe yazım skill’leri: dilbilgisi, zaman, ses, denetim · ultrawrite","Dokuz Türkçe yazım skill’i: dilbilgisi, anlatı zamanı, ses, yapay zekâ izi denetimi, dünya kurma ve sahne yazımı.","Skill’ler"),
"slop":("Yapay zekâ yazısı nasıl anlaşılır? Türkçe YZ izleri · ultrawrite","Türkçe metinde yapay zekâ izleri: çeviri kokusu, negatif paralellik, -maktadır salgını ve klişeler. Kötü örnek ve düzeltilmiş hâliyle.","YZ izleri"),
"dayanak":("Türkçe yazım kuralları neye dayanıyor? Yöntem · ultrawrite","ultrawrite kurallarının dayanağı: 6.000 cümlelik inceleme, 34 test öyküsü, 36 kural, kaynaklar ve bilinen sınırlar.","Dayanak"),
"kurulum":("Claude Code, Cursor ve Codex’e skill kurulumu · ultrawrite","ultrawrite kurulumu: Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot, Grok Build, Claude uygulaması ve Manus için adımlar.","Kurulum"),
}
for n,(t,d,label) in P.items():
    f=pathlib.Path(f"docs/{n}.html"); s=f.read_text()
    url=B if n=="index" else B+n+".html"
    a=lambda v:html.escape(v,quote=True)
    s=re.sub(r"<title>.*?</title>\n",lambda m:f"<title>{t}</title>\n",s,count=1)
    s=re.sub(r'<meta name="(description|keywords|robots|twitter:[a-z]+)"[^>]*>\n','',s)
    s=re.sub(r'<meta property="og:[a-z_:]+"[^>]*>\n','',s)
    s=re.sub(r'<script type="application/ld\+json">.*?</script>\n','',s,flags=re.S)
    m=[f'<meta name="description" content="{a(d)}">','<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">']
    for k,v in [("type","website" if n=="index" else "article"),("site_name","ultrawrite"),("locale","tr_TR"),("title",t),("description",d),("url",url),("image",B+"og.jpg"),("image:width","1200"),("image:height","630")]:
        m.append(f'<meta property="og:{k}" content="{a(v)}">')
    m.append('<meta name="twitter:card" content="summary_large_image">')
    g=[{"@type":"WebPage","url":url,"name":t,"description":d,"inLanguage":"tr","isPartOf":{"@id":B+"#site"}}]
    if n=="index":
        g+=[{"@type":"WebSite","@id":B+"#site","name":"ultrawrite","url":B,"inLanguage":"tr"},
            {"@type":"SoftwareSourceCode","name":"ultrawrite","description":d,"codeRepository":"https://github.com/ocalmehmet704-sys/ultrawrite","inLanguage":"tr","url":B}]
    else:
        g.append({"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"ultrawrite","item":B},{"@type":"ListItem","position":2,"name":label,"item":url}]})
    m.append('<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False)+'</script>')
    s=s.replace('<link rel="canonical"',"\n".join(m)+'\n<link rel="canonical"',1)
    f.write_text(s)
