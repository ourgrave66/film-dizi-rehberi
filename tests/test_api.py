import os
import tempfile
import unittest

from app import create_app


class IceriklerApiTestCase(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.database_path = os.path.join(self.temp_dir.name, "test.sqlite3")
        self.app = create_app(
            {
                "TESTING": True,
                "DATABASE": self.database_path,
            }
        )
        self.client = self.app.test_client()

    def tearDown(self):
        self.temp_dir.cleanup()

    def test_pages_render(self):
        expected_links = ('href="/"', 'href="/icerikler"', 'href="/ekle"', 'href="/hakkinda"')
        for path in ("/", "/icerikler", "/ekle", "/hakkinda"):
            with self.subTest(path=path):
                response = self.client.get(path)
                self.assertEqual(response.status_code, 200)
                html = response.get_data(as_text=True)
                for link in expected_links:
                    self.assertIn(link, html)

    def test_search_form_and_add_form_render_controls(self):
        search_page = self.client.get("/icerikler").get_data(as_text=True)
        self.assertIn('id="icerik-arama"', search_page)
        self.assertIn('id="sonuc-sayaci"', search_page)
        self.assertIn('id="arama-temizle"', search_page)
        self.assertIn('id="bos-sonuc"', search_page)
        self.assertIn('id="icerik-listesi"', search_page)

        add_page = self.client.get("/ekle").get_data(as_text=True)
        self.assertIn('id="icerik-form" novalidate', add_page)
        self.assertIn('name="baslik"', add_page)
        self.assertIn('name="aciklama"', add_page)
        self.assertIn('name="bilgi"', add_page)
        self.assertIn('id="form-mesaji"', add_page)

    def test_static_assets_are_served(self):
        with self.client.get("/static/script.js") as response:
            self.assertEqual(response.status_code, 200)
        with self.client.get("/static/style.css") as response:
            self.assertEqual(response.status_code, 200)
            stylesheet = response.get_data(as_text=True)
        self.assertIn("@media (max-width: 600px)", stylesheet)
        self.assertIn("grid-template-columns: minmax(0, 1fr)", stylesheet)
        self.assertIn("input:focus-visible", stylesheet)
        self.assertIn("textarea:focus-visible", stylesheet)
        self.assertIn("button:focus-visible", stylesheet)

    def test_get_returns_seeded_icerikler(self):
        response = self.client.get("/api/icerikler")

        self.assertEqual(response.status_code, 200)
        icerikler = response.get_json()
        self.assertGreaterEqual(len(icerikler), 6)
        self.assertTrue(
            {"id", "baslik", "aciklama", "bilgi", "olusturma"}.issubset(
                icerikler[0]
            )
        )

    def test_post_rejects_blank_baslik(self):
        initial_count = len(self.client.get("/api/icerikler").get_json())
        response = self.client.post(
            "/api/icerikler",
            json={"baslik": "   ", "aciklama": "Açıklama", "bilgi": "Film"},
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn("hata", response.get_json())
        self.assertEqual(
            len(self.client.get("/api/icerikler").get_json()), initial_count
        )

    def test_post_creates_icerik(self):
        response = self.client.post(
            "/api/icerikler",
            json={
                "baslik": "Yeni İçerik",
                "aciklama": "Kısa açıklama",
                "bilgi": "Dizi · Dram",
            },
        )

        self.assertEqual(response.status_code, 201)
        created = response.get_json()
        self.assertEqual(created["baslik"], "Yeni İçerik")

        list_response = self.client.get("/api/icerikler")
        self.assertIn(created, list_response.get_json())

    def test_posted_content_survives_app_restart(self):
        response = self.client.post(
            "/api/icerikler",
            json={
                "baslik": "Kalıcı Kayıt",
                "aciklama": "Yeniden başlatma testi",
                "bilgi": "Film · Dram",
            },
        )
        self.assertEqual(response.status_code, 201)

        restarted_app = create_app(
            {
                "TESTING": True,
                "DATABASE": self.database_path,
            }
        )
        with restarted_app.test_client() as restarted_client:
            records = restarted_client.get("/api/icerikler").get_json()
        self.assertTrue(any(row["baslik"] == "Kalıcı Kayıt" for row in records))


if __name__ == "__main__":
    unittest.main()
