from contextlib import closing
import sqlite3
from pathlib import Path


PROJECT_DIR = Path(__file__).resolve().parent
DATABASE_PATH = PROJECT_DIR / "data" / "site.db"

ORNEK_ICERIKLER = [
    (
        "Kıyıdaki Sinyal",
        "Issız bir sahilde bulunan eski telsiz, kasabanın geçmişindeki kayıp bir olayı açığa çıkarır.",
        "Film · Gizem",
    ),
    (
        "Kırık Takvim",
        "Her bölümde aynı güne dönen bir ailenin, döngüyü sona erdirmenin yolunu arayışı.",
        "Dizi · Bilim Kurgu",
    ),
    (
        "Yörünge Dokuz",
        "Bir araştırma ekibi, uzak bir gezegende beklenmedik bir yaşam iziyle karşılaşır.",
        "Film · Macera",
    ),
    (
        "Son Perde",
        "Küçük bir tiyatronun topluluğu, kapanma tehlikesine karşı yeni bir oyun hazırlar.",
        "Dizi · Dram",
    ),
    (
        "Kül Atlası",
        "Gezgin bir haritacı, volkanik bir adalar zincirinde unutulmuş yerleşimleri arar.",
        "Film · Fantastik",
    ),
    (
        "Sessiz Frekans",
        "Gece vardiyasındaki bir radyo sunucusu, yayına gelen şifreli mesajları takip eder.",
        "Dizi · Gerilim",
    ),
]


def seed_database(database_path=DATABASE_PATH):
    database_path = Path(database_path)
    database_path.parent.mkdir(parents=True, exist_ok=True)
    schema = (PROJECT_DIR / "schema.sql").read_text(encoding="utf-8")

    with closing(sqlite3.connect(database_path)) as connection:
        with connection:
            connection.executescript(schema)
            count = connection.execute("SELECT COUNT(*) FROM icerik").fetchone()[0]
            if count == 0:
                connection.executemany(
                    """
                    INSERT INTO icerik (baslik, aciklama, bilgi)
                    VALUES (?, ?, ?)
                    """,
                    ORNEK_ICERIKLER,
                )


if __name__ == "__main__":
    seed_database()
    print(f"Veritabanı hazır: {DATABASE_PATH}")
