## Ölçülmüş slop ve sınırları

Ayrıntı: `raporlar/01-tr-ai-izleri.md`, `raporlar/02-slop-olcum.md`. Çalışmaların neredeyse hepsi İngilizce; Türkçeye taşındığı kanıtlanmadı.

## Ölçülmüş
- **Antislop (arXiv 2510.15061):** insan baz çizgisine oranla slop ölçümü. "not X, it's Y" kalıbı 6,3 kat; "heart hammered ribs" 1.192 kat; 67 modelde ortak kalıplar tablosu. Baz çizgi kurgu değil, genel web ve Reddit/Gutenberg sıklığı. Liste modelden modele değişir, ezber listeye güvenme.
- **Hamilton ve Mimno (2605.26492):** 20.000 hikâyede 11 sözcük %88,3'ünde geçti (Elias, deniz feneri vb.). Yalnızca özet okundu, orta güven. Ad, mekân ve meslek yığılması en ucuz ölçülebilir slop.
- **Reinhart (PNAS):** YZ nominalleştirmeyi 1,5-2 kat, ortaç yan cümleyi 2-5 kat fazla kullanıyor (İngilizce, tür karışık). Bu, "kısa kopuk cümle" imajıyla çelişir.
- **PNAS "Sui Generis" (Xu ve ark.):** olay örgüsü yankısını ölçer.
- **Bergin ve Atasoy 2026 (UTÖAD 6(2), 415-438), Türkçe:** farklı/toplam sözcük oranı YZ %6,9, öğrenci %16,3. Havuzlanmış oran, YZ metni yaklaşık %47 daha uzun; sonuç uzunluktan etkilenmiş olabilir. Atıf yapılan Coşar (2025) tersi oranlar veriyor, yani "YZ daha az çeşitli" kesin değil.

## Zayıf ya da folklor
- "Kısa kopuk cümle, tek nesne, düzgün kapanış jesti YZ imzasıdır": hiçbir ölçümde yok. Bu kalıbı kullanmamak yine de iyi zanaat olabilir, ama kanıtlı diye sunma.
- Perplexity ve burstiness = YZ: Liang ve ark.'na göre dedektörler ana dili İngilizce olmayan insan yazısını YZ sayıyor. Kalite ölçütü yapma.
- Bileşik slop skoru (EQ-Bench ağırlıkları): gerekçe yok, sıralama ağırlığa göre kırılgan.
- "Yüksek sıcaklık ve şunu yazma talimatı çözer": 2606.17350'ye göre anlamlı etki yok (yalnızca özet).
- Türk okuyucu YZ'yi ayırt edebilir: Tunç 2026'da 160 öğrenci taklit Sait Faik/Edgü öykülerini YZ'den ayırt edemedi (sayısal sonuç yok). Ayırt edilemezlik kanıtı sayılmaz.
- "RLHF yaratıcılığı öldürüyor": tek nedenli anlatım zayıf; SFT veri bileşiminin payı büyük.

## Pratik
- Aynı istemle birkaç çıktı al, ortak hamleyi at. Beş seçenek iste, hepsinden uzak yönü seç.
- Sahne duygu eğrisini önceden planla; ardışık sahnelerin duygu şekli aynıysa değiştir (çok zayıf kanıt, deneme).
- Taban modele ya da az ayarlı modele yönel; yoksa yasak listesine ek olarak sahne kısıtı ver.


---
