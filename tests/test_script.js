const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const script = fs.readFileSync(
  path.join(__dirname, "..", "static", "script.js"),
  "utf8",
);

class FakeElement {
  constructor(tagName = "div") {
    this.tagName = tagName;
    this.children = [];
    this.listeners = new Map();
    this.className = "";
    this.textContent = "";
    this.value = "";
    this.hidden = false;
    this.focused = false;
  }

  append(...elements) {
    for (const element of elements) {
      this.children.push(
        ...(element.isFragment ? element.children : [element]),
      );
    }
  }

  replaceChildren(...elements) {
    this.children = [];
    this.append(...elements);
  }

  addEventListener(eventName, listener) {
    this.listeners.set(eventName, listener);
  }

  dispatch(eventName) {
    const listener = this.listeners.get(eventName);
    assert.ok(listener, `No ${eventName} listener registered`);
    return listener({ preventDefault() {} });
  }

  querySelector(selector) {
    const isMatch = (element) => {
      if (selector.startsWith("#")) {
        return element.id === selector.slice(1);
      }
      if (selector.startsWith(".")) {
        return element.className.split(/\s+/).includes(selector.slice(1));
      }
      return false;
    };
    const search = (elements) => {
      for (const element of elements) {
        if (isMatch(element)) {
          return element;
        }
        const match = search(element.children);
        if (match) {
          return match;
        }
      }
      return null;
    };
    return search(this.children);
  }

  focus() {
    this.focused = true;
  }

  reset() {
    for (const element of this.children) {
      element.value = "";
    }
  }
}

class FakeDocument {
  constructor(elements) {
    this.elements = elements;
  }

  querySelector(selector) {
    return this.elements[selector] || null;
  }

  createElement(tagName) {
    return new FakeElement(tagName);
  }

  createDocumentFragment() {
    const fragment = new FakeElement();
    fragment.isFragment = true;
    return fragment;
  }
}

function createSearchPage() {
  const elements = {
    "#icerik-listesi": new FakeElement("section"),
    "#icerik-arama": new FakeElement("input"),
    "#arama-temizle": new FakeElement("button"),
    "#sonuc-sayaci": new FakeElement("p"),
    "#bos-sonuc": new FakeElement("p"),
    "#icerik-hatasi": new FakeElement("p"),
  };
  return { document: new FakeDocument(elements), elements };
}

function createFormPage() {
  const form = new FakeElement("form");
  const title = new FakeElement("input");
  title.id = "baslik";
  const description = new FakeElement("textarea");
  description.id = "aciklama";
  const info = new FakeElement("input");
  info.id = "bilgi";
  form.append(title, description, info);
  const message = new FakeElement("p");

  return {
    document: new FakeDocument({
      "#icerik-form": form,
      "#form-mesaji": message,
    }),
    form,
    title,
    description,
    info,
    message,
  };
}

async function runScript(document, fetch) {
  vm.runInNewContext(script, { document, fetch });
  await new Promise((resolve) => setImmediate(resolve));
}

async function testTitleFilteringAndClear() {
  const { document, elements } = createSearchPage();
  let getCount = 0;
  await runScript(document, async () => {
    getCount += 1;
    return {
      ok: true,
      json: async () => [
        { baslik: "Kıyıdaki Sinyal", aciklama: "A", bilgi: "Film" },
        { baslik: "Kırık Takvim", aciklama: "B", bilgi: "Dizi" },
        { baslik: "Sinyal Günlüğü", aciklama: "C", bilgi: "Dizi" },
      ],
    };
  });

  const search = elements["#icerik-arama"];
  const cards = elements["#icerik-listesi"].children;
  search.value = "Kıyıdaki";
  search.dispatch("input");
  assert.deepEqual(cards.map((card) => card.hidden), [false, true, true]);
  assert.equal(elements["#sonuc-sayaci"].textContent, "1 içerik");

  search.value = "  kIYıDaKİ  ";
  search.dispatch("input");
  assert.deepEqual(cards.map((card) => card.hidden), [false, true, true]);
  assert.equal(elements["#sonuc-sayaci"].textContent, "1 içerik");

  search.value = "bulunmayan ifade";
  search.dispatch("input");
  assert.equal(elements["#sonuc-sayaci"].textContent, "0 içerik");
  assert.equal(elements["#bos-sonuc"].hidden, false);

  search.value = "   ";
  search.dispatch("input");
  assert.deepEqual(cards.map((card) => card.hidden), [false, false, false]);
  assert.equal(elements["#sonuc-sayaci"].textContent, "3 içerik");
  assert.equal(elements["#bos-sonuc"].hidden, true);

  search.value = "bulunmayan ifade";
  search.dispatch("input");
  elements["#arama-temizle"].dispatch("click");
  assert.equal(search.value, "");
  assert.deepEqual(cards.map((card) => card.hidden), [false, false, false]);
  assert.equal(elements["#sonuc-sayaci"].textContent, "3 içerik");
  assert.equal(getCount, 1);
}

async function testBlankTitleErrorAndSuccessfulPost() {
  const { document, form, title, description, info, message } = createFormPage();
  const requests = [];
  await runScript(document, async (url, options) => {
    requests.push({ url, options });
    return {
      ok: true,
      json: async () => ({ id: 7, baslik: "Yeni İçerik" }),
    };
  });

  title.value = "   ";
  await form.dispatch("submit");
  assert.equal(requests.length, 0);
  assert.equal(message.hidden, false);
  assert.equal(message.textContent, "Başlık boş bırakılamaz.");
  assert.equal(title.focused, true);

  title.value = " Yeni İçerik ";
  description.value = " Açıklama ";
  info.value = " Film · Dram ";
  await form.dispatch("submit");
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "/api/icerikler");
  assert.equal(requests[0].options.method, "POST");
  assert.deepEqual(JSON.parse(requests[0].options.body), {
    baslik: "Yeni İçerik",
    aciklama: "Açıklama",
    bilgi: "Film · Dram",
  });
  assert.equal(title.value, "");
  assert.equal(description.value, "");
  assert.equal(info.value, "");
  assert.equal(message.textContent, "İçerik başarıyla eklendi.");
  assert.ok(message.className.includes("message-success"));
}

async function main() {
  await testTitleFilteringAndClear();
  await testBlankTitleErrorAndSuccessfulPost();
  console.log("JavaScript arama ve form testleri başarılı.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
