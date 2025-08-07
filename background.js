chrome.contextMenus.create({
  id: "extract-product-json",
  title: "商品情報をコピー",
  contexts: ["page"],
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "extract-product-json") {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content_script.js"],
    });
  }
});
