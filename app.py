from pathlib import Path

from flask import Flask, jsonify, render_template, request

from database import close_db, get_db
from seed import DATABASE_PATH, seed_database


def create_app(test_config=None):
    app = Flask(__name__)
    app.config.from_mapping(DATABASE=str(DATABASE_PATH))
    if test_config is not None:
        app.config.update(test_config)

    Path(app.config["DATABASE"]).parent.mkdir(parents=True, exist_ok=True)
    seed_database(app.config["DATABASE"])
    app.teardown_appcontext(close_db)

    @app.get("/")
    def ana_sayfa():
        toplam_icerik = get_db().execute(
            "SELECT COUNT(*) FROM icerik"
        ).fetchone()[0]
        return render_template("index.html", toplam_icerik=toplam_icerik)

    @app.get("/icerikler")
    def icerikler_sayfasi():
        return render_template("icerikler.html")

    @app.get("/ekle")
    def ekle_sayfasi():
        return render_template("ekle.html")

    @app.get("/hakkinda")
    def hakkinda_sayfasi():
        return render_template("hakkinda.html")

    @app.get("/api/icerikler")
    def get_icerikler():
        rows = get_db().execute(
            """
            SELECT id, baslik, aciklama, bilgi, olusturma
            FROM icerik
            ORDER BY id
            """
        ).fetchall()
        return jsonify([dict(row) for row in rows])

    @app.post("/api/icerikler")
    def post_icerik():
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            return jsonify(hata="Geçerli bir JSON nesnesi gönderilmelidir."), 400

        baslik = data.get("baslik")
        if not isinstance(baslik, str) or not baslik.strip():
            return jsonify(hata="Başlık boş bırakılamaz."), 400

        aciklama = data.get("aciklama", "")
        bilgi = data.get("bilgi", "")
        if not isinstance(aciklama, str) or not isinstance(bilgi, str):
            return jsonify(
                hata="Açıklama ve tür/format bilgisi metin olmalıdır."
            ), 400

        db = get_db()
        cursor = db.execute(
            """
            INSERT INTO icerik (baslik, aciklama, bilgi)
            VALUES (?, ?, ?)
            """,
            (baslik.strip(), aciklama.strip(), bilgi.strip()),
        )
        db.commit()

        row = db.execute(
            """
            SELECT id, baslik, aciklama, bilgi, olusturma
            FROM icerik
            WHERE id = ?
            """,
            (cursor.lastrowid,),
        ).fetchone()
        return jsonify(dict(row)), 201

    return app


app = create_app()


if __name__ == "__main__":
    app.run()
