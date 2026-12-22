# TDB101 Türk Dili I — Final ve Tüm Dönem Çalışma Portalı

Aksaray Üniversitesi **TDB101 Türk Dili I** dersi final sınavı (final çekirdek slaytları + vize konuları) için hazırlanmış çevrimdışı, tek başına çalışabilen etkileşimli hazırlık ve sınav simülasyon sitesi.

## Modüller

1. **`index.html`** — Ana pano, final sınav kapsamı, çalışma ilerleme çubuğu (`localStorage`), 12 ünite takip ızgarası, ders notu bankoları ve 4 açılır hızlı başvuru tablosu.
2. **`konu_calisma_rehberi.html`** — 12 ünite (4 final çekirdek + 8 vize/tüm dönem) eksiksiz ders notları, kırmızı uyarı kutuları, arama, `hashchange` desteği ve 36 çözümlü mini kontrol sorusu.
3. **`noktalama_atolyesi.html`** — 41 slaytlık *Noktalama İşaretleri* sunumu için 10 canlı örnek inceleyici, 12 adet `( )` boşluk yerleştirme seti ve 15 kırmızı UYARI doğru/yanlış düellosu.
4. **`alfabe_ve_dil_atolyesi.html`** — 13 alfabe karşılaştırma matrisi (15 soru), 24 dünya dili köken-yapı laboratuvarı (12 soru), 6 renkli ses olayı paragrafı ve canlı kelime analiz aracı.
5. **`final_deneme_sinavi.html` & `final_soru_bankasi.js`** — 200 dengeli 5 şıklı soru (120 final çekirdek + 80 vize/çıkmış), 6 sabit 100 puanlık sınav provası (Prova 6: ASÜ 2022–2023 A Grubu 20 soru), rastgele deneme üretici ve yanlış defteri.

## Teknik Notlar

- Harici CDN veya sunucu bağımlılığı yoktur; doğrudan tarayıcıda ve GitHub Pages üzerinde çalışır.
- İlerleme verileri tarayıcının yerel belleğinde (`localStorage: tdb101_final_progress`) saklanır.
