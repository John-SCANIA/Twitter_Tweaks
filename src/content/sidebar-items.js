// 左サイドバーで非表示にできる項目。設定画面とコンテンツスクリプトの両方で使う。
// hrefs はリンク先（新旧の画面の両方）。profile はユーザーごとに変わるので特別扱い。
const SIDEBAR_ITEMS = [
  { id: "home", label: "ホーム", hrefs: ["/home"] },
  { id: "explore", label: "話題を検索", hrefs: ["/explore"] },
  { id: "notifications", label: "通知", hrefs: ["/notifications"] },
  { id: "follow", label: "フォロー", hrefs: ["/i/connect_people"] },
  { id: "messages", label: "チャット / メッセージ", hrefs: ["/i/chat", "/messages"] },
  { id: "calls", label: "通話", hrefs: ["/i/calls"] },
  { id: "grok", label: "Grok", hrefs: ["/i/grok"] },
  { id: "history", label: "履歴", hrefs: ["/i/history"] },
  { id: "creatorStudio", label: "Creator Studio", hrefs: ["/i/jf/creators/studio"] },
  { id: "articles", label: "記事", hrefs: ["/compose/articles"] },
  { id: "premium", label: "プレミアム", hrefs: ["/i/premium_sign_up", "/i/premium"] },
  { id: "profile", label: "プロフィール", profile: true },
  { id: "more", label: "もっと見る", more: true },
  // 古い画面にだけある項目
  { id: "lists", label: "リスト（旧画面）", suffix: "/lists" },
  { id: "bookmarks", label: "ブックマーク（旧画面）", hrefs: ["/i/bookmarks"] },
  { id: "communities", label: "コミュニティ（旧画面）", suffix: "/communities" },
  { id: "jobs", label: "求人（旧画面）", hrefs: ["/jobs"] },
  { id: "verifiedOrgs", label: "認証済み組織（旧画面）", prefix: "/i/verified-orgs" },
  { id: "post", label: "ポストする（旧画面の大きいボタン）", testid: "SideNav_NewTweet_Button" }
];
