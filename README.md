# CineRehber

CineRehber, film ve dizi önerilerini bir arada tutup başlığa göre aramayı
kolaylaştıran kişisel bir rehber sitesidir. Film ve dizi izlemeyi seven,
izleme listesine yeni içerikler eklemek ve önerileri hızlıca bulmak isteyen
ziyaretçiler için hazırlanmıştır.

## Proje yapısı

```text
.
├── .gitignore              # Yerel veritabanı, sanal ortam ve Python cache kuralları
├── app.py                  # Flask sayfa rotaları ve JSON API uçları
├── AI_NOTLARI.md           # Kullanılan ana promptlar ve kod açıklamaları
├── database.py             # SQLite bağlantısı ve istek sonunda bağlantıyı kapatma
├── README.md               # Proje, kurulum ve API belgeleri
├── schema.sql              # icerik tablosunun SQL şeması
├── seed.py                 # data/site.db dosyasını ve başlangıç kayıtlarını oluşturma
├── requirements.txt        # Flask bağımlılığı
├── TEST_NOTLARI.md         # T1–T9 kabul ölçütleri ve doğrulama sonuçları
├── data/
│   └── site.db             # seed.py tarafından üretilen SQLite veritabanı
├── screenshots/
│   ├── 01_anasayfa.png     # Ana Sayfa
│   ├── 02_arama.png        # Eşleşen arama sonucu
│   ├── 03_bos_sonuc.png    # Boş arama sonucu
│   ├── 04_ekle.png         # İçerik ekleme ve başarı mesajı
│   └── 05_mobil.png        # 390 px mobil görünüm
├── templates/
│   ├── base.html           # Ortak menü ve sayfa iskeleti
│   ├── index.html          # Ana Sayfa
│   ├── icerikler.html      # Arama, sonuç sayacı ve içerik kartları alanı
│   ├── ekle.html           # İçerik ekleme formu
│   └── hakkinda.html       # Proje hakkında
├── static/
│   ├── script.js           # API’den içerik yükleme, arama ve ekleme formu
│   └── style.css           # Ortak, duyarlı sayfa stilleri
└── tests/
    ├── test_api.py         # Flask sayfaları, API ve kalıcılık testleri
    └── test_script.js      # İstemci arama ve form davranışı testleri
```

`data/site.db`, `python seed.py` komutuyla oluşturulur; uygulama başlarken de
veritabanının ve başlangıç kayıtlarının hazır olduğundan emin olunur. Örnek
kayıtlar yalnızca tablo boşsa eklenir. Oluşturulan veritabanı `.gitignore`
tarafından Git dışında tutulur.

## Ekran görüntüleri

- [Ana Sayfa](screenshots/01_anasayfa.png)
- [Normal arama](screenshots/02_arama.png)
- [Boş sonuç](screenshots/03_bos_sonuc.png)
- [Ekle formu ve başarı mesajı](screenshots/04_ekle.png)
- [390 px mobil görünüm](screenshots/05_mobil.png)

## Veritabanı şeması

`schema.sql`, `icerik` tablosunu oluşturur:

| Alan | Tür | Açıklama |
| --- | --- | --- |
| `id` | INTEGER | Otomatik artan birincil anahtar |
| `baslik` | TEXT | Boş olamayan içerik başlığı |
| `aciklama` | TEXT | İçerik açıklaması |
| `bilgi` | TEXT | Tür/format bilgisi |
| `olusturma` | TEXT | Oluşturulma zamanı; varsayılanı `CURRENT_TIMESTAMP` |

Başlık veritabanında da boş veya yalnızca boşluklardan oluşan değerleri
engelleyen bir kısıtlamaya sahiptir.

## Kurulum ve çalıştırma

Python sanal ortamı oluşturup etkinleştirin:

```bash
python -m venv .venv
source .venv/bin/activate
```

Windows PowerShell'de etkinleştirme komutu:

```powershell
.venv\Scripts\Activate.ps1
```

Flask'ı yükleyin, veritabanını hazırlayın ve uygulamayı başlatın:

```bash
pip install flask
python seed.py
python app.py
```

Uygulama `http://127.0.0.1:5000` adresinde açılır. Sayfalar: `/`,
`/icerikler`, `/ekle` ve `/hakkinda`.

## API uçları

### `GET /api/icerikler`

Veritabanındaki tüm kayıtları JSON dizisi olarak döndürür. Her kayıt `id`,
`baslik`, `aciklama`, `bilgi` ve `olusturma` alanlarını içerir.

### `POST /api/icerikler`

JSON gövdesinde `baslik`, `aciklama` ve `bilgi` alanlarını alır. Başlık
eksikse, boşsa veya yalnızca boşluklardan oluşuyorsa `400` ve anlamlı bir hata
mesajı döner. Başarılı ekleme `201` yanıtı ve oluşturulan kaydı döndürür.

Örnek:

```bash
curl -X POST http://127.0.0.1:5000/api/icerikler \
  -H 'Content-Type: application/json' \
  -d '{"baslik":"Örnek","aciklama":"Kısa açıklama","bilgi":"Film · Dram"}'
```

## Testler

```bash
python -m unittest discover -s tests
node --check static/script.js
node tests/test_script.js
```

Node.js yalnızca istemci JavaScript testlerini çalıştırmak için gereklidir;
Flask uygulamasının çalışması için gerekmez.

## GitHub

Proje deposu: <https://github.com/ourgrave66/ilm-dizi-rehberi>
