---
name: ultra-pysco
description: İlk birkaç deneme çöpe gittikten ve model hikâyeyi yeterince kavradıktan sonra devreye girer. LLM duygusal düzleşmesini (Narrative Flattening) kırmak için 4 ailede toplanan 18 bağımsız, uzun zamana yayılan (pasif zemin %0–79) ve %80 üstünde baskınlaşan (aktif) okuyucu eksenini iki ayrı dosyada (author-emotion vs. model-emotion) takip eder. ultrawrite v3.5.3 ailesiyle tam uyumludur.
---
# ultra-pysco: Uzun Süreli Duygu Eğrisi Takibi

Bu skill **ultrawrite** ailesinin parçasıdır. Tek ana amacı vardır: **duygusal monotonluğu yıkmak.**

**Neden gerekir? (Kanıt notu)**
- **Narrative Flattening (`arXiv:2605.27878`, arXiv ön baskısı; ölçüm OLMo 32B modellerinde):** Post-training aşamaları (SFT/DPO/RLVR) kurmaca metinde yüksek yoğunluklu duyguları bastırıp anlatıyı nötre çeker; en büyük sıkışma edebî kurguda görülür. Saf *"daha duygusal yaz"* talimatı bunu çözmez; dışsal durum takibi (dual-curve JSON / grafik) bu skill'in **Tasarım** önerisidir; makale bunu sınamaz.
- **Alışma / Desensitization (`Frontiers in Psychology 2020`, `doi:10.3389/fpsyg.2020.558234` — Kanıtlı):** Tekrarlayan yüksek gerilimde öz-bildirim uyarılma ve fizyolojik tepki (SCL) düşer. Çalışma gerilimli bir film parçasını ölçer; her eksene ve metne genellemek **Tasarım**dır.
- **Sürekli geçişler (`Cowen & Keltner 2017`, *PNAS* — Kanıtlı):** Duygular ikili anahtar değil, sürekli eğrilerle (*continuous gradients*) bağlı ayrı boyutlardır.
- **Tasarım:** 18 eksenlik yerleşim, %70 aile sınırı, %80 aktif eşiği ve `delta > 15` düzeltme kuralı **Tasarım** düzeyindedir (edebiyat özelinde çok eksenli A/B ölçümü henüz yoktur). Folklora kural muamelesi yapılmaz.

## Ne zaman devreye girer?

- İlk birkaç deneme tutmayıp çöpe gittikten ve model hikâyeyi, karakterleri, ritmi yeterince kavradıktan sonra çalışır.
- Sıfırdan ilk taslakta açılmaz; önce `ultrawrite` akışıyla hikâye kurulur.
- Kural 12 (*duygu adı yerine taşıyıcı kullan*) burada da geçerlidir: eksen adları yalnızca takip dosyaları içindir, metnin içinde hiçbir duygunun adı geçmez.
- **Dosya bazlı çalışma:** Tüm takip, grafik ve JSON çıktıları dosyada tutulur (`author-emotion`, `model-emotion`).

## Temel kurallar

1. **Sıfır-toplam değildir.** Bir eksenin düşmesi diğerinin artması anlamına gelmez. Farklı ailelerden birden fazla eksen aynı anda farklı yoğunluklarda yürüyebilir.
2. **Anlık şok değil, sürekli eğri.** Eksenler tek cümlede parlayıp sönen tepkiler değil; bölüm ve hikâye boyunca grafikte yavaşça yükseltilip alçaltılabilen durumlardır.
3. **İki yoğunluk katmanı:**
   - **Pasif zemin (%0–79):** Arka planda sürekli taşınır, yavaş rampa ile ayarlanır.
   - **Aktif (%80–100):** Eşiği aşınca sahneyi ve okuyucuyu ele geçirir, baskın hâle gelir.
4. **Aile içi çakışma sınırı:** Aynı ailedeki (ör. iki bedensel/interoceptif) iki eksen aynı anda **%70 ve üstüne** çıkarılmaz.
5. **Alışma (desensitization) ve soğuma:**
   - Bir ekseni **%80+ seviyesinde okuma süresince 5–10 dakikadan (yaklaşık 2 sahneden) uzun** tutma.
   - Her tepe (*peak*) sonrasında bilinçli bir düşüş (*valley*) ve mikro varyasyon (detay türü veya çapraz eksen kayması) bırak.
6. **İnisiyatif sınırı (`ultrawrite`):** Yazarın hedef eğrisini onaysız değiştirme; kitle seviyesini (özellikle `sensory-heat` ve Brutal ilişkili sahnelerde) kendiliğinden yükseltme ya da düşürme.

## İki dosya sözleşmesi (dual-curve)

`ultra-pysco` iki ayrı dosyayı birbirine karıştırmadan tutar (`ultraworld` içindeki `kesin` / `taslak` disipliniyle aynı):

1. **`author-emotion` (`intended`):** Yazarın hedeflediği eğri. **NoSQL gibi davranır:** yalnızca yazarın belirttiği eksenler yazılır; belirtilmeyenler dosyaya eklenmez, "0" sayılmaz, serbest bırakılır.
2. **`model-emotion` (`produced`):** Modelin yazdığı gerçek metinden çıkarılan eğri (`taslak`). Yazar dosyasından kopyalanmaz.

### Delta kontrolü ve iş akışı

1. Sahne başında `author-emotion` (`intended`) JSON'u yükle.
2. Metni `ultrawrite` kurallarıyla yaz.
3. Sahne sonunda `model-emotion` (`produced`) değerlerini çıkar.
4. `delta = produced - intended` hesapla. **Mutlak sapma > 15 puan** ise sonraki sahneye açık yönlendirme yaz (ör. *"somatic-ache +10, friction sabit"*). *"Daha duygusal ol"* gibi boş talimat yazma.
5. Görsel okuma bilen ortamda sabit renkli **grafik** önerilir; görsel okumayan modellerde `dual-curve-schema.json` şeması kullanılır.

## 4 Aile, 18 Bağımsız Eksen

### A. Bedensel / İç-duyumsal Aile (`interoceptive`) — *aynı anda en çok 1 eksen %70+*
| Eksen | Dosya | Renk | Pasif (%0–79) | Aktif (%80+) |
| :--- | :--- | :--- | :--- | :--- |
| **Bedensel Sızı** | `emotions/somatic-ache.md` | `#2980B9` | İnce burkulma, iç çekme | Fiziksel ağırlık, boğaz düğümü |
| **Duyusal Isı** | `emotions/sensory-heat.md` | `#D35400` | Sıcaklık, gerilim, çekim | Yoğun arzu, şehvet, bedensel odak |
| **Boşluk** | `emotions/hollowness.md` | `#7F8C8D` | Soğuk arka plan, mesafe | Tam uyuşma (pasif ağırlıklı kullan) |
| **Geçicilik Sızısı** | `emotions/impermanence.md` | `#5DADE2` | Zaman ve kırılganlık farkındalığı | Dingin ama derin vedalaşma hâli |

### B. Bilişsel / Epistemik Aile (`cognitive`) — *aynı anda en çok 1 eksen %70+*
| Eksen | Dosya | Renk | Pasif (%0–79) | Aktif (%80+) |
| :--- | :--- | :--- | :--- | :--- |
| **Kuşku** | `emotions/suspicion.md` | `#16A085` | "Bir şey eksik" tereddüdü | Paranoya, her satırın altını kazıma |
| **Merak Sürekliliği** | `emotions/curiosity-thread.md` | `#1ABC9C` | Yavaş bilgi eksikliği, gerilim-bekleyiş | Uzun belirsizlik döngüsü, sürekli kanca |
| **Bilişsel Düğüm** | `emotions/cognitive-knot.md` | `#27AE60` | Hafif kafa karışıklığı, uyumsuzluk | Anlamı oturtamama, bilişsel gerilim |
| **Estetik Sürtünme** | `emotions/aesthetic-friction.md` | `#7D3C98` | Hafif üslup sapması, yavaşlama | Bilinçli biçim zorluğu ve ödülü |

### C. Zaman / Akış Ailesi (`temporal`) — *aynı anda en çok 1 eksen %70+*
| Eksen | Dosya | Renk | Pasif (%0–79) | Aktif (%80+) |
| :--- | :--- | :--- | :--- | :--- |
| **İleri İtki** | `emotions/momentum.md` | `#F39C12` | Rahatça sayfayı çevirme | Bilgi/eylem zinciriyle soluksuz kapılma |
| **Takıntı** | `emotions/obsession.md` | `#8E44AD` | Aklın kenarında kalma | Aynı noktaya yapışma, saplantı krizi |
| **İrade Sürtünmesi** | `emotions/friction.md` | `#5D6D7E` | Hafif bunaltı, ağırlaşan hava | Okumak için irade isteyen sıkıntı |
| **Boş Süre** | `emotions/dead-time.md` | `#95A5A6` | Yavaş tempo, ölü zaman | Düşünsel durgunluk, estetik boşluk |
| **Zaman Kayması** | `emotions/time-shift.md` | `#E67E22` | Hafif zaman algısı değişimi | Derin akış (*flow*), süre kaybı |

### D. Benlik / Aşkınlık ve Bağ Ailesi (`transcendent-social`) — *aynı anda en çok 1 eksen %70+*
| Eksen | Dosya | Renk | Pasif (%0–79) | Aktif (%80+) |
| :--- | :--- | :--- | :--- | :--- |
| **Ego Yükü** | `emotions/ego-load.md` | `#C0392B` | İnce kıyas sürtünmesi | Ağır utanç, küçülme veya kibir krizi |
| **İrade Felci** | `emotions/will-paralysis.md` | `#616A6B` | Geciktirme, kaygısız isteksizlik | Tam eylemsizlik (*acedia*), tıkanıklık |
| **Ölçek Küçülmesi** | `emotions/scale-awe.md` | `#2E86C1` | Geniş dünya hissi, sessiz saygı | Beklentiyi aşan büyüklük (*awe*) |
| **Ahlaki Isınma** | `emotions/moral-warmth.md` | `#D4AC0D` | Sakin güven, sessiz takdir | Düşük uyarılmayla gelen erdem sıcaklığı |
| **Birliktelik Kabarması** | `emotions/communal-swell.md` | `#E74C3C` | Ortaklık, "biz" zemini | Yoğun bağlanma (*kama muta*) |

## ultrawrite v3.5.3 ailesiyle kalibrasyon

- **ultragrammar:** Tasvir fiilleri (`-(y)Iver-`, `-(y)Ip dur-`, `-(y)A kal-`, `-(y)Ayaz-`) duygu adı yazmadan hâli taşır. Eğri ayarı `-dı` zinciriyle, "ve" yığılmasıyla ya da çeviri edilgeniyle yapılmaz (Kural 1–10).
- **ultratense:** Kip seçimi doğrudan eğri aracıdır: `-yor` akan zemin, `-mış` uzaklık ve yeni fark ediş, `-mıştı` referanslı öncelik, `-ardı` huy/tekrar, `-dı` ani kesik hamle, `-acaktı` geçmişte gelecek.
- **ultravoice:** Tonu cümle uzunluğuyla değil **bilgi dozajı ve anlatıcı mesafesiyle** değiştir (Kural 16). *"Kısa cümle gerilim yaratır"* folkloru geçersizdir.
- **ultracheck:** 300 kelimelik yerel denetimde ve bölüm sonu taramasında (Kural 28) `delta > 15` sapmalarını ve parmak izi klişelerini (susma/bakma vuruşu yığılması, soğuyan çay, aforizma repliği, yerine koyma kapanışı) kontrol et.
- **ultracraft:** İş görmeyen sözcük taşımama ilkesi geçerlidir. Tasvire eylem bağı ver (Kural 33), süre/derece/tutum taşıyan sözcüğü atma (Kural 31), her sahnenin sonunda "ne değişti?" yanıtıyla eğri yönünü tek satır eşle (Kural 26).
- **ultraworld:** Paralel hatların eğrileri ayrı tutulur. Bölümü aşan `obsession`, `suspicion` ve `curiosity-thread` izleri `evren/tohumlar.md` defterine işlenir (Kural 27).
- **ultrabrutal:** Brutal seviyede `somatic-ache`, `hollowness` ve `friction` sahne içinde, somut beden ayrıntısı, mekân haritası ve ikinci duyuyla taşınır; araya sakin sahne konur ki okur uyuşmasın.
