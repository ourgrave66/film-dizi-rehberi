(() => {
  const list = document.querySelector("#icerik-listesi");
  if (list) {
    setupContentSearch(list);
  }

  const form = document.querySelector("#icerik-form");
  if (form) {
    setupContentForm(form);
  }

  function setupContentSearch(container) {
    const searchInput = document.querySelector("#icerik-arama");
    const clearButton = document.querySelector("#arama-temizle");
    const resultCount = document.querySelector("#sonuc-sayaci");
    const emptyMessage = document.querySelector("#bos-sonuc");
    const errorMessage = document.querySelector("#icerik-hatasi");
    let cards = [];

    function filterCards() {
      const query = searchInput.value.trim().toLocaleLowerCase("tr-TR");
      let visibleCount = 0;

      for (const card of cards) {
        const title = card.querySelector(".content-card-title").textContent
          .trim()
          .toLocaleLowerCase("tr-TR");
        const matches = title.includes(query);
        card.hidden = !matches;
        if (matches) {
          visibleCount += 1;
        }
      }

      resultCount.textContent = `${visibleCount} içerik`;
      emptyMessage.hidden = visibleCount !== 0;
    }

    function createCard(content) {
      const card = document.createElement("article");
      card.className = "content-card";

      const title = document.createElement("h2");
      title.className = "content-card-title";
      title.textContent = content.baslik;
      card.append(title);

      const description = document.createElement("p");
      description.className = "content-card-description";
      description.textContent = content.aciklama || "Açıklama eklenmemiş.";
      card.append(description);

      const info = document.createElement("p");
      info.className = "content-card-info";
      info.textContent = content.bilgi || "Tür/format belirtilmemiş";
      card.append(info);

      return card;
    }

    searchInput.addEventListener("input", filterCards);
    clearButton.addEventListener("click", () => {
      searchInput.value = "";
      filterCards();
      searchInput.focus();
    });

    fetch("/api/icerikler")
      .then((response) => {
        if (!response.ok) {
          throw new Error("İçerikler sunucudan alınamadı.");
        }
        return response.json();
      })
      .then((contents) => {
        if (!Array.isArray(contents)) {
          throw new Error("Sunucudan gelen içerik biçimi geçersiz.");
        }

        const fragment = document.createDocumentFragment();
        for (const content of contents) {
          fragment.append(createCard(content));
        }
        container.replaceChildren(fragment);
        cards = Array.from(container.children);
        filterCards();
      })
      .catch((error) => {
        errorMessage.textContent = error.message;
        errorMessage.hidden = false;
        resultCount.textContent = "0 içerik";
      });
  }

  function setupContentForm(contentForm) {
    const titleInput = contentForm.querySelector("#baslik");
    const descriptionInput = contentForm.querySelector("#aciklama");
    const infoInput = contentForm.querySelector("#bilgi");
    const message = document.querySelector("#form-mesaji");

    function showMessage(text, type) {
      message.textContent = text;
      message.className = `message message-${type}`;
      message.hidden = false;
    }

    contentForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const baslik = titleInput.value.trim();
      if (!baslik) {
        showMessage("Başlık boş bırakılamaz.", "error");
        titleInput.focus();
        return;
      }

      try {
        const response = await fetch("/api/icerikler", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            baslik,
            aciklama: descriptionInput.value.trim(),
            bilgi: infoInput.value.trim(),
          }),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.hata || "İçerik eklenemedi.");
        }

        contentForm.reset();
        showMessage("İçerik başarıyla eklendi.", "success");
      } catch (error) {
        showMessage(error.message || "İstek sırasında bir hata oluştu.", "error");
      }
    });
  }
})();
