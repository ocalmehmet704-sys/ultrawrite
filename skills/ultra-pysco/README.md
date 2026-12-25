# ultra-pysco (v2)

İlk birkaç deneme çöpe gittikten ve model hikâyeyi yeterince kavradıktan sonra devreye giren, uzun süreli duygu eğrisi takip skill'i. `ultrawrite` v3.5.3 ailesinin parçasıdır.

## Ne zaman oku
- Model her sahnede aynı güvenli, orta-yoğun tonda akıyorsa (*Narrative Flattening*).
- Yazarın hedeflediği duygu (`author-emotion`) ile modelin ürettiği duyguyu (`model-emotion`) iki ayrı dosyada görünür kılmak gerektiğinde.
- Anlık şoklar yerine bölüm boyunca yavaşça yükseltilip alçaltılabilen pasif zemin (%0–79) + %80 üstü aktif eksen takibi gerektiğinde.

## Yapı
- `SKILL.md` — aktivasyon koşulu, iki dosya sözleşmesi, 4 aile / 18 eksen tablosu, alışma/soğuma kuralları ve `ultrawrite` ailesi kalibrasyonu.
- `dual-curve-schema.json` — görsel okumayan modeller için çift eğri ve `delta > 15` düzeltme JSON şeması.
- `emotions/` — 4 aileye ayrılmış 18 bağımsız eksen dosyası:
  - **Bedensel (`interoceptive`):** `somatic-ache.md`, `sensory-heat.md`, `hollowness.md`, `impermanence.md`
  - **Bilişsel (`cognitive`):** `suspicion.md`, `curiosity-thread.md`, `cognitive-knot.md`, `aesthetic-friction.md`
  - **Zaman (`temporal`):** `momentum.md`, `obsession.md`, `friction.md`, `dead-time.md`, `time-shift.md`
  - **Benlik/Aşkınlık (`transcendent-social`):** `ego-load.md`, `will-paralysis.md`, `scale-awe.md`, `moral-warmth.md`, `communal-swell.md`
