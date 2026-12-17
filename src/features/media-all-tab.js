// プロフィールのタブ列に、画像と動画をまとめて見られる「全メディア」タブを足す。
// Xのメディア欄自体は動画と画像に分かれてしまったので、検索の
// 「from:ユーザー filter:media」のメディア表示を開く。
(() => {
  const MARK = "data-tr-media-all";
  const LABEL = "全メディア";
  // 「新しい順」は最新タブ（f=live、ツイート一覧で投稿順）、「グリッド」はメディアタブ（f=media、並びはX任せ）
  function searchUrl(user, order) {
    const q = encodeURIComponent(`from:${user} filter:media`);
    return `/search?q=${q}&src=typed_query&f=${order === "grid" ? "media" : "live"}`;
  }

  function buildTab(source, user, order) {
    // タブを包む要素ごと複製して、Xのタブと同じ見た目にする
    const wrapper = source.closest('[role="presentation"]') || source;
    const clone = wrapper.cloneNode(true);
    clone.setAttribute(MARK, `${user}:${order}`);
    clone.removeAttribute("id");
    const link = clone.matches("a") ? clone : clone.querySelector("a");
    link.removeAttribute("id");
    link.setAttribute("href", searchUrl(user, order));
    link.setAttribute("aria-selected", "false");
    link.removeAttribute("data-testid");
    link.removeAttribute("data-active");
    // 旧画面：選択中の下線（中身のない div）を消す
    link.querySelectorAll("div").forEach((div) => {
      if (!div.children.length && !div.textContent.trim()) div.remove();
    });
    // 文字を差し替える（新画面は見た目用と読み上げ用の2か所に同じ文字がある）
    const leaves = [...link.querySelectorAll("span")].filter(
      (s) => !s.children.length && s.textContent.trim()
    );
    if (leaves.length) leaves.forEach((s) => (s.textContent = LABEL));
    else link.textContent = LABEL;
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      event.stopPropagation();
      location.assign(searchUrl(user, order));
    }, true);
    return clone;
  }

  TR.register({
    id: "mediaAllTab",
    settingKey: "mediaAllTab",
    apply(settings) {
      const order = settings.mediaAllOrder;
      const found = XDom.profileTabs();
      if (!found) return;
      const existing = found.tablist.querySelector(`[${MARK}]`);
      if (existing) {
        if (existing.getAttribute(MARK) === `${found.user}:${order}`) return;
        existing.remove(); // 別のプロフィールに移動したか、並び順の設定が変わった
      }
      // 選択されていない、リンクのタブを見本にする（新画面の「メディア」などはボタン）
      const links = found.tabs.filter((t) => t.tagName === "A");
      const source = links.find((t) => t.getAttribute("aria-selected") !== "true") || links[0];
      if (!source) return;
      const lastTab = found.tabs[found.tabs.length - 1];
      const anchor = lastTab.closest('[role="presentation"]') || lastTab;
      anchor.after(buildTab(source, found.user, order));
    },
    cleanup() {
      document.querySelectorAll(`[${MARK}]`).forEach((el) => el.remove());
    }
  });
})();
