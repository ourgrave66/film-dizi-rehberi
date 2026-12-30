# AI Notları

Bu notlarda CineRehber çalışmasında kullanılan beş ana prompt ve bunlara
verilen yanıtların özeti yer alır. Prompt metinleri, konuşmada kullanıcı
tarafından gönderilen içerikten alınmıştır. Tarihler 2026-12-30'dur.

## Prompt 1 — Proje planı

- **Tarih:** 2026-12-30
- **Araç:** GitHub Copilot
- **Amaç:** Kod yazmadan önce önerilen klasör yapısını ve sayfa/API kabul
  ölçütlerini belirlemek.
- **Promptun tam metni:**

```text
Python (Flask), SQLite, HTML, CSS ve JavaScript kullanarak "CineRehber" adlı bir film ve dizi rehberi kişisel web sitesi yapacağım.

Proje gereksinimleri:
- Ortak menü: Ana Sayfa, İçerikler, Ekle, Hakkında
- Ana Sayfa: site adı, hedef kitle, kısa tanıtım, veritabanındaki toplam içerik sayısı ve İçerikler sayfasına bağlantı
- İçerikler: SQLite veritabanından API ile çekilen en az 5 film/dizi kartı (başlık, açıklama, tür/format bilgisi), başlığa göre anlık arama kutusu, sonuç sayacı, boş sonuç mesajı ve Temizle düğmesi
- Ekle: başlık, açıklama ve tür/format alanlarından oluşan form; boş başlık kabul edilmeyecek
- Hakkında: konuyu seçme gerekçesi ve sitenin ziyaretçiye faydası
- API uçları: GET /api/icerikler ve POST /api/icerikler (boş başlıkta 400 dönmeli)

Bu proje için önerilen klasör/dosya yapısını ve her sayfa ile API için temel kabul ölçütlerini maddeler halinde planlar mısın? Henüz kod yazma.
[cite: 2, 3]

Copilot cevabı verince **"tamam"** yaz (istersen çıktının kısa bir özetini de at, `AI_NOTLARI.md` için not alalım), hemen **Prompt 2 (Veritabanı ve API)** kısmına geçelim!
```

- **Yanıt özeti:** Önerilen Flask/SQLite/templates/static klasör yapısı ile her sayfa
  ve API ucu için maddeli kabul ölçütleri verildi.
- **Kabul/değişiklik gerekçesi:** Plan gereksinimleri kapsadığı için kabul edildi;
  ilk aşamada özellikle kod yazılmaması istendi ve buna uyuldu.

## Prompt 2 — Veritabanı ve Flask backend

- **Tarih:** 2026-12-30
- **Araç:** GitHub Copilot
- **Amaç:** İstenen şemayı, başlangıç verisini, Flask sayfalarını ve API'yi
  uygulamak.
- **Promptun tam metni:**

```text
Şimdi planladığımız CineRehber projesi için veritabanı ve Flask backend dosyalarını oluşturmanı istiyorum:
1. schema.sql: icerik tablosu (id, baslik, aciklama, bilgi, olusturma) olsun.
2. seed.py: data/site.db veritabanını oluştursun ve tablo boşsa en az 6 özgün film ve dizi örneği eklesin (başlık, açıklama, tür/format bilgisi).
3. app.py:
   - Ana Sayfa (/) toplam içerik sayısını SQLite'tan okuyup index.html'e göndersin.
   - İçerikler (/icerikler), Ekle (/ekle) ve Hakkında (/hakkinda) sayfalarını render etsin.
   - GET /api/icerikler: tüm kayıtları JSON olarak döndürsün.
   - POST /api/icerikler: yeni kayıt eklesin; başlık boşsa veya sadece boşluktan oluşuyorsa 400 hata kodu ve anlamlı bir hata mesajı döndürsün.

Kodları oluşturur musun?
```

- **Yanıt özeti:** `icerik` tablosu, `data/site.db` için altı özgün seed kaydı,
  dört sayfa rotası ve GET/POST API uçları oluşturuldu. Sayfa rotalarının
  çalışabilmesi için temel şablonlar da eklendi.
- **Kabul/değişiklik gerekçesi:** İstenen alan adları ve kayıt sayısı
  karşılandığı için kabul edildi. API'de başlık sunucu tarafında da doğrulanıyor;
  geçersiz değerlerde `400` dönüyor.

## Prompt 3 — HTML şablonları ve JavaScript

- **Tarih:** 2026-12-30
- **Araç:** GitHub Copilot
- **Amaç:** Dört sayfanın içeriğini, arama kontrollerini ve API ile çalışan
  istemci davranışlarını oluşturmak.
- **Promptun tam metni:**

```text
Şimdi CineRehber için tüm HTML şablonlarını ve JavaScript arama/form kodlarını oluşturmanı istiyorum:
1. templates/base.html: Ortak üst menü (Ana Sayfa, İçerikler, Ekle, Hakkında), style.css bağlantısı ve sayfa içerik bloğu olsun.
2. templates/index.html: Site adı (CineRehber), hedef kitle, kısa tanıtım, veritabanındaki toplam içerik sayısı ve İçerikler sayfasına giden bir bağlantı olsun.
3. templates/icerikler.html: Label'lı arama kutusu, sonuç sayacı, Temizle düğmesi, boş sonuç mesajı alanı ve API'den yüklenecek film/dizi kartları için kapsayıcı olsun.
4. templates/ekle.html: Başlık, açıklama ve tür/format (bilgi) alanlarından oluşan form ve başarı/hata mesajı alanı olsun.
5. templates/hakkinda.html: Konuyu seçme gerekçesi ve sitenin ziyaretçiye nasıl yardımcı olduğunu anlatan metin olsun.
6. static/script.js:
   - İçerikler sayfası açıldığında GET /api/icerikler ile verileri bir kez çeksin ve kartları ekrana bassın.
   - Arama kutusuna yazdıkça sadece kart başlıklarını filtrelesin (büyük/küçük harf duyarsız, baştaki ve sondaki boşluklar yok sayılsın).
   - Sonuç sayacını güncellesin; eşleşme yoksa boş sonuç mesajını göstersin.
   - Temizle düğmesi kutuyu boşaltsın ve tüm kartları tekrar göstersin.
   - Ekle formunu POST /api/icerikler ile göndersin; başlık boşsa hata mesajı göstersin, başarılıysa formu temizleyip başarı mesajı versin.

Dosyaları oluşturur musun?
```

- **Yanıt özeti:** Tüm şablonlar dolduruldu; `script.js` API'den bir kez liste
  yüklüyor, yalnızca başlığa göre filtreliyor ve ekleme formunu gönderiyor.
  Görünüm için ortak CSS de eklendi.
- **Kabul/değişiklik gerekçesi:** İstenen sayfa kontrolleri ve istemci akışları
  tamamlandığı için kabul edildi. Sonraki kabul testi aşamasında boş başlık
  mesajının görünür olması ayrıca doğrulandı.

## Prompt 4 — Ortak CSS ve mobil uyum

- **Tarih:** 2026-12-30
- **Araç:** GitHub Copilot
- **Amaç:** Tüm sayfalarda ortak, okunabilir ve mobilde taşmayan tasarım ile
  klavye odak stillerini sağlamak.
- **Promptun tam metni:**

```text
Şimdi CineRehber için static/style.css dosyasını oluşturmanı istiyorum. Tasarım ve erişilebilirlik kuralları:
- Modern, sade ve okunabilir bir film/dizi rehberi görünümü olsun (tüm sayfalarda ortak kullanılacak).
- Üst menü (header/nav) tüm sayfalarda düzenli dursun ve mobilde taşmasın.
- İçerikler sayfasındaki kartlar masaüstünde ızgara (grid), mobilde tek sütun halinde görünsün.
- 390 px ekran genişliğinde kesinlikle yatay taşma (horizontal overflow) olmasın.
- Tüm input, textarea ve butonlarda klavye ile gezinirken (Tab) net ve görünür odak (focus-visible) halkası olsun.
- Arama kutusu, sonuç sayacı, Temizle düğmesi, boş sonuç mesajı ve Ekle formu mesaj kutuları belirgin ve şık görünsün.

style.css dosyasını oluşturur musun?
```

- **Yanıt özeti:** Ortak renkler ve bileşen stilleri, responsive menü ve
  içerik kartları, mobil tek sütun görünümü, form/arama/mesaj stilleri ve
  `:focus-visible` odak halkaları eklendi.
- **Kabul/değişiklik gerekçesi:** Mobil stiller ve klavye odağı kod düzeyinde
  gözden geçirildi. Tarayıcı bulunmadığı için 390 px gerçek ekran ölçümü
  yapılamadı; bu kısıt TEST_NOTLARI.md'de açıkça belirtiliyor.

## Prompt 5 — T1–T9 kabul ölçütleri incelemesi

- **Tarih:** 2026-12-30
- **Araç:** GitHub Copilot
- **Amaç:** Oluşturulan backend, şema, seed, şablon ve JavaScript'i arama,
  yönlendirme, mobil erişilebilirlik ve kalıcılık ölçütlerine göre denetlemek.
- **Promptun tam metni:**

```text
Oluşturduğun tüm dosyaları (app.py, schema.sql, seed.py, templates/, static/script.js, static/style.css) şu kabul ölçütlerine göre gözden geçir ve eksik/hatalı bir yer varsa düzelt:
- T1: Bir başlığın ayırt edici bölümünü yazınca yalnızca eşleşen kartlar görünmeli, sayaç doğru olmalı.
- T2: Harf büyüklüğü değişse ve kenarlara boşluk eklense bile aynı başlıklar eşleşmeli.
- T3: Olmayan bir ifade yazılınca sayaç 0 olmalı ve boş sonuç mesajı görünmeli.
- T4: Temizle düğmesine basınca veya kutuya yalnızca boşluk yazınca tüm kartlar görünmeli.
- T5: Tüm sayfalardaki ortak menü bağlantıları doğru sayfalara gitmeli.
- T6: 390 px genişlikte yatay taşma olmamalı; input ve düğmelere Tab ile ulaşılabilmeli.
- T7 & T8: Ekle formundan yeni kayıt eklenince sayfa yenilense ve sunucu yeniden başlatılsa bile SQLite'tan gelmeli.
- T9: Başlık boş bırakılıp gönderilince kayıt oluşmamalı ve hata mesajı görünmeli.

Bir hata veya iyileştirme noktası bulursan güncelle, bulmazsan kontrol sonucunu maddeler halinde özetle.
[cite: 3]

---

Copilot kontrolü bitince terminalde `python seed.py` (gerekirse) ve `python app.py` çalıştırıp siteyi tarayıcıda açabilirsin. Sonra **"tamam"** yaz; birlikte **5 ekran görüntüsünü**, **README.md / AI_NOTLARI.md / TEST_NOTLARI.md** dosyalarını ve **Git commit'lerini** halledip bitirelim!
```

- **Yanıt özeti:** Arama, sayaç, temizleme, yönlendirme ve SQLite kalıcılığı
  kontrol edildi. Boş başlık akışında HTML `required` doğrulamasının form
  `submit` olayını durdurup JavaScript mesajını göstermeyebileceği bulundu.
  Forma `novalidate` eklendi; JavaScript boş başlığı yakalayıp isteği
  göndermiyor. Uygulama yeniden oluşturma ile kalıcılık testi ve istemci
  davranış testleri eklendi.
- **Kabul/değişiklik gerekçesi:** T9 bulgusu kodla düzeltildi. T1–T5 ve T7–T9
  ölçütlerinin ilgili kod parçaları test edildi; T7 uçtan uca tarayıcı akışı
  yapılmadığı için ayrıca tamamlanmış sayılmadı. T8 aynı DB dosyasını kullanan
  yeni uygulama örneğiyle doğrulandı. T6 için responsive CSS ve odak kuralları
  kontrol edildi, ancak gerçek tarayıcı testi yapılmadı; sonuç eksik
  doğrulama olarak kaydedildi.

## Kod Açıklamaları

### 1. Form gönderim event listener'ı — `static/script.js`

```javascript
contentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const baslik = titleInput.value.trim();
  if (!baslik) {
    showMessage("Başlık boş bırakılamaz.", "error");
    titleInput.focus();
    return;
  }
```

Bu dinleyici form gönderildiği anda çalışır. Sayfanın normal form gönderimiyle
yenilenmesini engeller; başlığı boşluklardan arındırıp kontrol eder. Başlık
boşsa ekranda hata gösterir, başlık alanına odağı taşır ve API isteği yapmadan
işlemi bitirir. Doluysa devamındaki kod form verisini API'ye gönderir.

### 2. Başlığa göre arama filtresi — `static/script.js`

```javascript
const query = searchInput.value.trim().toLocaleLowerCase("tr-TR");
const title = card.querySelector(".content-card-title").textContent
  .trim()
  .toLocaleLowerCase("tr-TR");
const matches = title.includes(query);
card.hidden = !matches;
if (matches) {
  visibleCount += 1;
}
```

Arama ifadesinin ve kart başlığının kenar boşlukları atılır, Türkçe yerel
kurallara göre küçük harfe çevrilir. Başlık arama ifadesini içeriyorsa kart
görünür bırakılır ve sayaç artırılır; eşleşmiyorsa kart gizlenir.
