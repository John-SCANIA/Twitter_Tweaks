// Xの画面の要素を探す共通関数。
// 2026年末からXは新しい画面（目印は data-engagement-action など）を順番に配っている。
// 古い画面（data-testid）に戻されても動くよう、両方の探し方を持っておく。
const XDom = {
  // タイムライン上のツイート（引用ツイートの中の article は除く）
  tweets() {
    const set = new Set(document.querySelectorAll('article[data-testid="tweet"]'));
    for (const a of document.querySelectorAll("article")) {
      if (a.parentElement && a.parentElement.closest("article")) continue;
      if (a.querySelector('[data-engagement-action], [data-testid="reply"]')) set.add(a);
    }
    return [...set];
  },

  // ツイートの操作バー（返信・リポスト・いいね…の列）
  // 動画プレーヤーなども role="group" なので、返信やいいねのボタンが入っている列だけを選ぶ。
  actionBar(article) {
    const ACTIONS =
      '[data-engagement-action="reply"], [data-engagement-action="like"], [data-testid="reply"], [data-testid="like"], [data-testid="unlike"]';
    for (const g of article.querySelectorAll('[role="group"]')) {
      if (g.closest("article") !== article) continue;
      if (g.querySelector('[role="group"]')) continue; // 外側の入れ物は除く
      if (g.querySelector(ACTIONS)) return g;
    }
    return null;
  },

  // ツイート自身のURL（/ユーザー/status/ID）。引用ツイート側のリンクは使わない。
  tweetPath(article) {
    const pick = (links) => {
      for (const a of links) {
        if (a.closest("article") !== article) continue;
        const m = (a.getAttribute("href") || "").match(/^\/([^/]+)\/status\/(\d+)$/);
        if (m) return m;
      }
      return null;
    };
    const m =
      pick([...article.querySelectorAll("a[href*='/status/'] time")].map((t) => t.closest("a"))) ||
      pick(article.querySelectorAll("a[href*='/status/']")) ||
      location.pathname.match(/^\/([^/]+)\/status\/(\d+)/);
    return m ? { user: m[1], id: m[2] } : null;
  },

  isRetweetButton(target) {
    return Boolean(
      target.closest &&
        (target.closest('[data-testid="retweet"]') ||
          target.closest('[data-engagement-action="retweet"] button, button[data-engagement-action="retweet"]'))
    );
  },

  // リツイートメニューの「リポスト」。「リポストを取り消す」は対象外。
  retweetConfirm() {
    const old = document.querySelector('[data-testid="retweetConfirm"]');
    if (old) return old;
    const LABELS = ["Repost", "Retweet", "リポスト", "リツイート", "转帖", "轉貼"];
    for (const item of document.querySelectorAll('[role="menu"] [role="menuitem"]')) {
      if (LABELS.includes(item.textContent.trim())) return item;
    }
    return null;
  },

  // 左サイドバーのナビゲーション
  sidebarNav() {
    return (
      document.querySelector('header[role="banner"] nav') ||
      [...document.querySelectorAll("nav")].find((n) => n.querySelector('a[href="/home"]') && n.querySelector('a[href="/explore"]')) ||
      null
    );
  },

  // プロフィールのタブ列と、表示中のユーザー名
  profileTabs() {
    const PROFILE_TAB = /^\/([A-Za-z0-9_]{1,15})\/(with_replies|highlights|articles|media|videos|photos|likes|reposts|superfollows)$/;
    for (const tablist of document.querySelectorAll('[role="tablist"]')) {
      const tabs = [...tablist.querySelectorAll('[role="tab"]')];
      for (const tab of tabs) {
        const m = (tab.getAttribute("href") || "").match(PROFILE_TAB);
        if (m) return { tablist, tabs, user: m[1] };
      }
    }
    return null;
  }
};
