document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formatForm");
  const status = document.getElementById("status");

  // 保存された設定を読み込む
  browser.storage.local.get("myus_shopping_outputFormat").then((result) => {
    const format = result.outputFormat || "json";
    form.elements["format"].value = format;
  });

  // フォームの送信時に設定を保存
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const selectedFormat = form.elements["format"].value;
    browser.storage.local
      .set({ myus_shopping_outputFormat: selectedFormat })
      .then(() => {
        status.textContent = "設定が保存されました。";
        setTimeout(() => {
          status.textContent = "";
        }, 1500);
      });
  });
});
