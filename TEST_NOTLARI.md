# Test Notları

T1–T4 davranışları `node tests/test_script.js` ile; sayfalar, API ve SQLite
kalıcılığı `python -m unittest discover -s tests` ile kontrol edildi. Statik
mobil ve focus kuralları ayrıca CSS içinde denetlendi. `screenshots/05_mobil.png`
390 px görünümde yatay taşma olmadığını görsel olarak gösterir; Tab ile gezinme
ayrı bir tarayıcı testi olarak kaydedilmedi.

| No | Test girdisi | Beklenen sonuç | Gerçekleşen sonuç | Geçti/Kaldı | Ekran görüntüsü dosya adı |
| --- | --- | --- | --- | --- | --- |
| T1 | Arama kutusuna `Kıyıdaki` yaz. | Yalnızca `Kıyıdaki Sinyal` kartı görünür; sayaç 1 olur. | JS davranış testi bir kartın görünür kaldığını ve `1 içerik` sayacını doğruladı. | Geçti | `screenshots/02_arama.png` |
| T2 | `  kIYıDaKİ  ` yaz. | Harf büyüklüğü ve baş/son boşluklardan bağımsız olarak aynı başlık eşleşir. | JS davranış testi Türkçe harf büyüklüğü ve kenar boşluklarıyla aynı kartı buldu; sayaç 1 oldu. Görselde normal arama eşleşmesi yer alıyor. | Geçti | `screenshots/02_arama.png` |
| T3 | `bulunmayan ifade` yaz. | Sayaç 0 olur ve boş sonuç mesajı görünür. | JS davranış testi `0 içerik` sayacını ve görünür boş sonuç mesajını doğruladı. | Geçti | `screenshots/03_bos_sonuc.png` |
| T4 | Arama alanına yalnızca boşluk yaz; sonra Temizle düğmesine bas. | Boşluk sorgusu tüm kartları gösterir; Temizle alanı sıfırlayıp tüm kartları geri getirir. | JS davranış testindeki üç örnek kartın tamamı her iki durumda da görünür oldu; sayaç `3 içerik` gösterdi. Görsel arama alanı ve Temizle düğmesini gösteriyor, tıklama anını değil. | Geçti | `screenshots/02_arama.png` |
| T5 | Her sayfada ortak menü bağlantılarını kontrol et. | Ana Sayfa, İçerikler, Ekle ve Hakkında doğru sayfalara gider. | HTML testleri dört bağlantı hedefini doğruladı; dört rota da `200` yanıtı verdi. Ana Sayfa menüsü görselde mevcut. | Geçti | `screenshots/01_anasayfa.png` |
| T6 | 390 px görünümde sayfaları aç; Tab ile arama alanı, Temizle ve form kontrollerine ilerle. | Yatay taşma olmaz; input ve düğmeler klavye odağını görünür biçimde gösterir. | 390 px mobil ekran görüntüsünde içerik yatay taşmıyor; CSS'te input/textarea/button için `:focus-visible` kuralları var. Tab sırası gerçek tarayıcıda ayrıca denenmedi. | Kaldı — Tab testi yapılmadı | `screenshots/05_mobil.png` |
| T7 | Ekle formuyla `Kalıcı Kayıt` başlıklı içerik gönder; sayfayı yenileyip liste API'sini yeniden çağır. | Başarılı ekleme SQLite'a yazılır ve yenileme sonrasında listede bulunur. | İstemci testi formun POST yöntemini ve alanlarını, API testi SQLite'a yazma/GET ile okumayı ayrı doğruladı. Başarı mesajı görüntüsü var; tarayıcıda yenilemeyle tamamlanan uçtan uca akış yapılmadı. | Kaldı — uçtan uca tarayıcı testi yapılmadı | `screenshots/04_ekle.png` |
| T8 | İçerik ekledikten sonra aynı SQLite dosyasını kullanan yeni Flask uygulaması oluştur. | Sunucu/uygulama yeniden başlatıldıktan sonra kayıt SQLite'tan okunur. | Persistence testi uygulamayı yeniden oluşturarak aynı DB dosyasında `Kalıcı Kayıt` kaydını buldu. Bu davranışa özel ekran görüntüsü yok. | Geçti | — |
| T9 | Başlığı boş bırak veya yalnızca boşluk girip formu gönder. | Kayıt oluşmaz; form hata mesajı gösterir. | İstemci testi boşluk başlıkta hata gösterildiğini ve POST yapılmadığını doğruladı. API testi boş başlığı `400` ile reddetti ve kayıt sayısını değiştirmedi. Boş başlık hata ekranı görüntülenmedi. | Geçti | — |
