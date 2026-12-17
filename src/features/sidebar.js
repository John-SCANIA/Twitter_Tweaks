// 選んだ左サイドバーの項目を隠す。
// 新しい画面は data-testid がないので、リンク先を見て印（data-tr-sidebar）を付け、CSSで隠す。
(() => {
  const MARK = "data-tr-sidebar";
  const RESERVED = ["/home", "/explore", "/notifications", "/messages", "/jobs"];
  let style = null;

  function itemFor(el) {
    const href = (el.getAttribute("href") || "").split("?")[0];
    const testid = el.getAttribute("data-testid") || "";
    for (const item of SIDEBAR_ITEMS) {
      if (item.hrefs && item.hrefs.includes(href)) return item;
      if (item.prefix && href.startsWith(item.prefix)) return item;
      if (item.suffix && href.endsWith(item.suffix) && href.split("/").length === 3) return item;
      if (item.testid && testid === item.testid) return item;
      if (item.profile && (testid === "AppTabBar_Profile_Link" || (/^\/[A-Za-z0-9_]{1,15}$/.test(href) && !RESERVED.includes(href)))) return item;
      if (item.more && el.tagName === "BUTTON" && (testid === "AppTabBar_More_Menu" || el.getAttribute("aria-haspopup") === "menu")) return item;
    }
    return null;
  }

  TR.register({
    id: "sidebar",
    settingKey: null,
    apply(settings) {
      const nav = XDom.sidebarNav();
      if (nav) {
        for (const el of nav.querySelectorAll(`a, button, [data-testid="AppTabBar_More_Menu"]`)) {
          if (el.hasAttribute(MARK)) continue;
          const item = itemFor(el);
          if (item) el.setAttribute(MARK, item.id);
        }
        // 旧画面の大きいポストボタンはナビの外にある
        const postBtn = document.querySelector('a[data-testid="SideNav_NewTweet_Button"]:not([' + MARK + '])');
        if (postBtn) postBtn.setAttribute(MARK, "post");
      }
      const hidden = settings.hiddenSidebarItems || [];
      const text = hidden.length
        ? hidden.map((id) => `[${MARK}="${id}"]`).join(",\n") + " { display: none !important; }"
        : "";
      if (!style) {
        style = document.createElement("style");
        style.id = "tr-sidebar";
      }
      if (style.textContent !== text) style.textContent = text;
      if (!style.isConnected && document.documentElement) document.documentElement.appendChild(style);
    }
  });
})();
