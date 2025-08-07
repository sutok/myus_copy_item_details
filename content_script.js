(async function () {
  const getText = (selector) => {
    const el = document.querySelector(selector);
    // 前後の空白を削除、テキストト内のtabをスペースに変換
    return el ? el.textContent.trim().replace(/\t/g, " ") : null;
  };

  const getAttr = (selector, attr) => {
    const el = document.querySelector(selector);
    // 前後の空白を削除、テキストト内のtabをスペースに変換
    return el ? el.getAttribute(attr).trim().replace(/\t/g, " ") : null;
  };
  // 販売元サイトを取得
  const ships_from = getText(
    "body > div.page > div > main > section.merchant-product > div > div.merchant-product-top > div.merchant-product-details > table > tbody > tr:nth-child(1) > td:nth-child(2)"
  );
  // テーブルのテキストをKey:Valueのオブジェクトに変換
  const getTableText = (selector) => {
    const el = document.querySelector(selector);
    const rows = el.querySelectorAll("tr");
    const result = {};
    rows.forEach((row) => {
      const key = row
        .querySelector("td:first-child")
        .textContent.trim()
        .replace(/\t/g, " ");
      const value = row
        .querySelector("td:last-child")
        .textContent.trim()
        .replace(/\t/g, " ");
      result[key] = value;
    });
    return result;
  };

  // table1のテキストをkv形式で取得
  const table1 = getTableText(".simple-table.merchant-product-details-specs");
  // table2のテキストをkv形式で取得
  const table2 = getTableText(".simple-table.product-accordion-specs");

  // 商品情報を取得
  const data = {
    name: getText(".product-name") || getText("h1"),
    price: getText("#js-price-formatted", "textContent"),
    image: getAttr(
      ".main-image > span:nth-child(1) > span:nth-child(1)",
      "data-src"
    ),
    ...table1,
    ...table2,
  };
  // 商品情報取得

  // フォーマット設定を取得
  const { outputFormat } = await browser.storage.local.get(
    "myus_shopping_outputFormat"
  );
  const format = outputFormat || "tsv"; // デフォルトはtsv

  let textToCopy;
  if (format === "tsv") {
    textToCopy = Object.keys(data).join("\t") + "\n";
    textToCopy += Object.values(data).join("\t");
  } else {
    textToCopy = JSON.stringify(data, null, 2);
  }

  try {
    await navigator.clipboard.writeText(textToCopy);
    alert("商品情報をクリップボードにコピーしました。");
  } catch (err) {
    console.error("クリップボードへのコピーに失敗しました:", err);
    alert("クリップボードへのコピーに失敗しました。");
  }
})();
