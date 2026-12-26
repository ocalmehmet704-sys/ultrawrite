---
name: ultrawrite
description: Türkçe roman, öykü, sahne ya da bölüm yazarken veya düzeltirken mutlaka bu skill'i kullan. ultrawrite ailesinin yöneticisidir; yazmadan önce ultragrammar, ultratense, ultravoice, ultracheck ve ultracraft skill'lerini çağırır. Yapay zekâ çıktısının "çeviri Türkçesi", "İngilizce gibi", "yapay duruyor", "ton hep aynı", "duygu sahte" kusurlarını önler. Tetikleyiciler (roman yaz, öykü yaz, sahne yaz, bölüm yaz, metni düzelt, yapay duruyor, çeviri gibi, İngilizce gibi, ton aynı, duygu sahte, üslup, kitle seviyesi, fiilimsi, edilgen, ekler, zaman ekleri, paralel hikâye, /u-mod, arka plan dünyası, yan karakter ne yapıyor, story bible, tutarlılık, brutal seviye, vahşet ya da savaş sahnesi). İstek roman gibi görünmese bile Türkçe kurmaca metin üretilecekse kullan.
---

# ultrawrite: Türkçe kurmaca yazımı

## Önce bölümleri oku (zorunlu)

Bu skill'in kuralları bu dosyada değil, aşağıdaki dosyalardadır. İşe başlamadan **her birini Read aracıyla aç**; yollar bu skill'in klasörüne göredir. Açmadan yazma ve denetleme. Açamadığın dosya olursa yazara söyle.

1. `bolumler/01-baslamadan-sor.md`
2. `bolumler/02-inisiyatif.md`
3. `bolumler/03-civi-kurallar.md`
4. `bolumler/04-yazim-sirasi.md`
5. `bolumler/05-arka-plan-ajan.md`
6. `bolumler/06-duzeltme-modu.md`
7. `bolumler/07-paralel-hikaye.md`
8. `bolumler/08-kanit-duzeyleri.md`
9. `bolumler/epidemics.md`

## DUR: önce alt skill'leri çağır

ultrawrite bir ailedir. Bu dosya yöneticidir: soruları, ilkeyi, kuralları ve yazım sırasını taşır. Kuralların gerekçesi, örnekleri ve sınırları alt skill'lerdedir. Yalnızca bu dosyayla yazarsan skill'i kullanmamış olursun.

| Skill | İşi |
|---|---|
| **ultragrammar** | Türkçe iskelet: fiilimsiler, çatı, ekler, söz dizimi |
| **ultratense** | Zaman ve kip: -dı, -mış, -mıştı, -acaktı |
| **ultravoice** | Ses: duygu, ritim, anlatıcı mesafesi |
| **ultracheck** | Denetim: YZ izleri, slop, bariz kurgu, dönem ve dil tutarlılığı |
| **ultracraft** | Zanaat: ana ilkenin dayanağı, betimleme, diyalog, yazar teknikleri |
| **ultraworld** | Arka plan dünyası ve paralel hikâye (`/u-mod`) |
| **ultrabrutal** | Brutal seviye |
| **ultra-pysco** | Uzun süreli duygu eğrisi takibi (birkaç deneme tutmayınca) |

Yazmaya, düzeltmeye ya da yazara soru sormaya geçmeden önce:

1. **Skill aracıyla şu beş skill'i sırayla çağır:** `ultragrammar`, `ultratense`, `ultravoice`, `ultracheck`, `ultracraft`. Eklenti olarak kurulduysa adları `ultrawrite:ultragrammar` biçiminde görünebilir. Seviye Brutal ise `ultrabrutal`, `/u-mod` ya da paralel hikâye istendiyse `ultraworld` da çağrılır. İlk birkaç deneme tutmayıp çöpe gittiyse ve metin her sahnede aynı tonda akıyorsa `ultra-pysco` da çağrılır; ilk taslakta çağrılmaz.
2. **Skill aracı yoksa ya da bir skill listede görünmüyorsa,** o skill'in SKILL.md dosyasını Read aracıyla aç. Aynı klasördedirler: bu dosyanın klasörünün yanında `../ultragrammar/SKILL.md` gibi. Ortam "Base directory for this skill" diye bir yol verdiyse ona göre bul.
3. **Okuduğunu kanıtla.** Yazara, metnin dışında, tek satır yaz: `Yüklendi: <skill adları>`. Ardından her skill'den **bir** kuralı ya da bulguyu kendi sözünle tek satırda söyle. Söyleyemiyorsan o skill'i yüklememişsindir, geri dön.
4. **Yüklenemeyen skill.** Bir skill ne çağrılabiliyor ne açılabiliyorsa bunu yazara açıkça söyle ve hangisi olmadan yazdığını not et. Yüklemiş gibi davranma.

Alt skill'lerin kendi `references/` ve `raporlar/` dosyaları vardır. Bir kuralın `Ref:` satırı hangi skill'e ve dosyaya bakılacağını söyler. Ref satırı süs değildir, bakılacak yerin adresidir.

Bu adımı yapmadan yazılan metin teslim edilmez.

Dil modeli en olası devamı seçer. Sonuç ortalamaya akan, her sahnede aynı tonda, düzgün ve kapalı metindir. "Daha iyi yaz" bunu değiştirmez. Bu skill üç şey yapar: önce yazarı sorar, sonra Türkçe kurar, yazdıktan sonra denetler.

Ana ilke: **Bir cümle, anlattığı şeye oranla iş görmeyen sözcük taşıdığı ölçüde kötüdür.** Ölçü sözcük sayısı değil, sözcüğün iş görüp görmemesidir. İş gören sözcüğü atmak da kusurdur (kural 31). Dayanak: **ultracraft**.

Önerilerin kanıt düzeyi farklıdır (Bölüm 6). Folklora kural muamelesi yapma.

---

## 7. Alt skill'ler ve dosyaları

- **ultragrammar**: fiilimsi tabloları, Türkçe iskelet, ek seçimi, devrik cümle, çeviri Türkçesi izleri. `references/`: çatı, çekim ekleri, yapım ekleri, TDK anlatım bozuklukları. `raporlar/`: TDK notları, dilbilgisi kaynakları.
- **ultratense**: görülen ve öğrenilen geçmiş, -mıştı, -acaktı, zaman belirteci uyumu.
- **ultravoice**: duygu taşıyıcıları, ses, ritim, tempo; hangi iddia kanıtlı, hangisi folklor. `raporlar/`: duygu, Türk edebiyatı, ritim, kriz sahnesi.
- **ultracheck**: Wikipedia "Signs of AI writing" kurmaca karşılıkları, ölçülmüş slop, bariz kurgu, dönem ve dil tutarlılığı, çeviri kalıpları. `raporlar/`: YZ izleri, değer verme çabası, wiki maddeleri.
- **ultracraft**: ana ilkenin dayanağı (anlatım araştırması), kural adayları, çürüyen iddialar. `references/teknikler.md`: yazar teknikleri. `raporlar/`: anlatım ham raporları, *1984* çözümlemesi, teknik raporları.
- **ultraworld**: arka plan dünyası motoru (`/u-mod`), paralel hikâye, kesişme, tutarlılık. `raporlar/umod/`.
- **ultrabrutal**: Brutal seviyesinde sahne yazımı, doz ve seviye altı denetimi.

## Bölümler

- `bolumler/01-baslamadan-sor.md` — Başlamadan yazara sor
- `bolumler/02-inisiyatif.md` — İnisiyatif alma
- `bolumler/03-civi-kurallar.md` — Çivi kurallar
- `bolumler/04-yazim-sirasi.md` — Yazım sırası
- `bolumler/05-arka-plan-ajan.md` — Arka plan ajanı
- `bolumler/06-duzeltme-modu.md` — Düzeltme modu
- `bolumler/07-paralel-hikaye.md` — Paralel hikâye
- `bolumler/08-kanit-duzeyleri.md` — Kanıt düzeyleri
- `bolumler/epidemics.md` — -DI ve ek salgını

## Alt skill'ler

- ultragrammar, ultratense, ultravoice, ultracraft, ultracheck, ultraworld, ultrabrutal
