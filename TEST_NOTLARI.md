# Test Notları

T1–T4 davranışları `node tests/test_script.js` ile; sayfalar, API ve SQLite
kalıcılığı `python -m unittest discover -s tests` ile kontrol edildi. Statik
mobil ve focus kuralları ayrıca CSS içinde denetlendi. Gerçek tarayıcıda
390 px ekran/klavye testi ve ekran görüntüsü alınmadı.

| No | Test girdisi | Beklenen sonuç | Gerçekleşen sonuç | Geçti/Kaldı | Ekran görüntüsü dosya adı |
| --- | --- | --- | --- | --- | --- |
| T1 | Arama kutusuna `Kıyıdaki` yaz. | Yalnızca `Kıyıdaki Sinyal` kartı görünür; sayaç 1 olur. | JS davranış testi bir kartın görünür kaldığını ve `1 içerik` sayacını doğruladı. | Geçti | Henüz alınmadı |
| T2 | `  kIYıDaKİ  ` yaz. | Harf büyüklüğü ve baş/son boşluklardan bağımsız olarak aynı başlık eşleşir. | JS davranış testi Türkçe harf büyüklüğü ve kenar boşluklarıyla aynı kartı buldu; sayaç 1 oldu. | Geçti | Henüz alınmadı |
| T3 | `bulunmayan ifade` yaz. | Sayaç 0 olur ve boş sonuç mesajı görünür. | JS davranış testi `0 içerik` sayacını ve görünür boş sonuç mesajını doğruladı. | Geçti | Henüz alınmadı |
| T4 | Arama alanına yalnızca boşluk yaz; sonra Temizle düğmesine bas. | Boşluk sorgusu tüm kartları gösterir; Temizle alanı sıfırlayıp tüm kartları geri getirir. | JS davranış testindeki üç örnek kartın tamamı her iki durumda da görünür oldu; sayaç `3 içerik` gösterdi. | Geçti | Henüz alınmadı |
| T5 | Her sayfada ortak menü bağlantılarını kontrol et. | Ana Sayfa, İçerikler, Ekle ve Hakkında doğru sayfalara gider. | HTML testleri dört bağlantı hedefini doğruladı; dört rota da `200` yanıtı verdi. | Geçti | Henüz alınmadı |
| T6 | 390 px görünümde sayfaları aç; Tab ile arama alanı, Temizle ve form kontrollerine ilerle. | Yatay taşma olmaz; input ve düğmeler klavye odağını görünür biçimde gösterir. | CSS'te 600 px altında tek sütun, daraltılabilir genişlikler ve input/textarea/button `:focus-visible` kuralları var. Gerçek tarayıcı/klavye ölçümü yapılmadı. | Kaldı — tarayıcıda doğrulanmadı | Henüz alınmadı |
| T7 | Ekle formuyla `Kalıcı Kayıt` başlıklı içerik gönder; sayfayı yenileyip liste API'sini yeniden çağır. | Başarılı ekleme SQLite'a yazılır ve yenileme sonrasında listede bulunur. | İstemci testinde formun POST yöntemi ve alanları, API testinde SQLite'a yazma/GET ile okuma ayrı ayrı doğrulandı. Tarayıcıda formdan başlayıp yenilemeyle tamamlanan uçtan uca akış yapılmadı. | Kaldı — uçtan uca tarayıcı testi yapılmadı | Henüz alınmadı |
| T8 | İçerik ekledikten sonra aynı SQLite dosyasını kullanan yeni Flask uygulaması oluştur. | Sunucu/uygulama yeniden başlatıldıktan sonra kayıt SQLite'tan okunur. | Persistence testi uygulamayı yeniden oluşturarak aynı DB dosyasında `Kalıcı Kayıt` kaydını buldu. | Geçti | Henüz alınmadı |
| T9 | Başlığı boş bırak veya yalnızca boşluk girip formu gönder. | Kayıt oluşmaz; form hata mesajı gösterir. | İstemci testi boşluk başlıkta hata gösterildiğini ve POST yapılmadığını doğruladı. API testi boş başlığı `400` ile reddetti ve kayıt sayısını değiştirmedi. | Geçti | Henüz alınmadı |
