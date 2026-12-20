# Koma Ölçer

Ney ve ses kayıtlarını Türk müziğinin **AEU 53 komalık** sisteminde perdeye ve notaya çeviren, tamamen tarayıcıda çalışan bir uygulama. Ses hiçbir sunucuya gönderilmez.

## Neler yapar

- **Perde izi:** kaydın anlık perdesini (pYIN benzeri izleme + Viterbi) koma cinsinden çizer; vibrato, titreme, gırtlak sesi ve süslemeleri ayırır.
- **Kişisel akort profili:** icracının kendi perdelerini ve zamanla akort kaymasını bulur; notaları bu perdelere göre adlandırır.
- **Makamlar:** 29 makamın dizisi (Rast, Uşşak, Hicaz, Kürdilihicazkâr, Acemaşîran…); hızlı pasajlardaki basamaklar dizideki perdelere oturtulur.
- **Nota:** AEU arıza işaretleriyle porte; süreler en yakın nota değerine yuvarlanır.
- **Nota düzenleyici:** nota ekleme/silme, süre ve perde değiştirme, usul seçimi, geri al/yinele.
- **Dışa aktarma:** PDF ve MusicXML (.mxl; MuseScore vb. açar).
- **Neyinle birlikte çal:** kaydın perdesini hızını değiştirmeden kendi ney ahenginize kaydırır; sonucu MP3 olarak indirebilirsiniz.
- **Canlı dinleme**, kalibrasyon, gürültü azaltma.

## Kullanım

`index.html` tek dosyadır; GitHub Pages'te ya da herhangi bir statik sunucuda çalışır. Canlı dinleme için sayfanın HTTPS üzerinden açılması gerekir.

## Android uygulaması

[KomaOlcer.apk](https://github.com/ahmetserdardamili/koma-olcer/releases/download/android/KomaOlcer.apk) dosyasını telefonda indirip açın (Android 10 ve üstü). Sayfa uygulamanın içinde gelir; kayıt ve analiz internetsiz de çalışır. PDF, MusicXML ve MP3 dosyaları İndirilenler › Koma Ölçer klasörüne kaydedilir. Kabuğun kaynağı `android/` klasöründe; `index.html` her değiştiğinde GitHub Actions APK'yı yeniden derler.

## Geliştirme

```
npm install          # yalnızca SoundTouch paketini yeniden derlemek için gerekir
npm run build        # kaynak/ → index.html
npm test             # sentetik sinyallerle analiz testleri
```

- `kaynak/core.js` — analiz: perde izleme, notalama, akort profili, makam dizileri
- `kaynak/page.html` — arayüz, nota dizgisi, düzenleyici, PDF/MusicXML
- `kaynak/vendor/` — paketlenmiş SoundTouch, MP3 kodlayıcı (lamejs) ve nota yazı tipi alt kümesi
- `test/` — Node ile çalışan testler

Üçüncü taraf bileşenler ve lisansları: [UCUNCU_TARAF.md](UCUNCU_TARAF.md).
