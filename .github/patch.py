import pathlib
f=pathlib.Path("README.md"); s=f.read_text()
if "zeyrek" not in s:
    f.write_text(s.rstrip()+"\n\n## Teşekkür ve bağımlılık\n\nSalgın puanı (`skills/ultrawrite/scripts/salgin.py`) ek çözümlemesi için [zeyrek](https://pypi.org/project/zeyrek/) kullanır (MIT AND Apache-2.0). zeyrek, Zemberek projesine dayanır. Kurulum: `pip install -r skills/ultrawrite/requirements.txt`\n")
f=pathlib.Path("docs/dayanak.html"); s=f.read_text()
if 'id="salgin"' not in s:
    b='<section class="wrap blk" id="salgin"><div class="yaprak"><i class="golge" aria-hidden="true"></i><div class="kagit pg"><span class="eyebrow">Ek salgını denetimi</span><h2>-DI yığılması nasıl ölçülüyor?</h2><p>ultrawrite, paragraflara 0–100 arası bir ek yığılması puanı verir. Puan yalnız tekrarı işaretler, edebi kaliteyi ölçmez; karar yazarındır.</p><p>Ek çözümlemesi için <a href="https://pypi.org/project/zeyrek/">zeyrek</a> (MIT AND Apache-2.0, Zemberek tabanlı) kullanılır. Kurulum: <code>pip install -r skills/ultrawrite/requirements.txt</code></p></div></div></section>\n'
    assert "</main>" in s; f.write_text(s.replace("</main>",b+"</main>",1))
