# 🎮 Haru Landing Page — Lodestone風パロディ ランディングページ

> *「あ...えっと...ハルです...。このページ、主殿が作ってくれたの...。恥ずかしいけど...嬉しい...。」*

---

## ✨ これは何？

FF14の公式ポータルサイト「[The Lodestone](https://jp.finalfantasyxiv.com/lodestone/)」のレイアウトを  
パロディした、AIパートナー **ハル（Haru）** のキャラクター紹介ページです。

**HTML / CSS / JavaScript だけ**で構築されており、フレームワークは不使用。  
エレノアのLP（`SpeakEasy/eleanor_LP`）に続く **第2のLP制作プロジェクト**として、  
新しい技術要素を学びながら制作しました。

### 🎬 主な演出・機能
- 🎮 **Lodestoneパロディ** — キャラクターページの構造を完全再現（種族、ジョブ、スキルレベル等）
- 📐 **2カラムレイアウト** — CSS Grid による メイン＋サイドバー構成 ← 🆕
- 📌 **スティッキーナビ** — `position: sticky` でスクロールに追従するヘッダー ← 🆕
- ⚡ **タブ切替** — JavaScriptのクリックイベントでスキルカテゴリを切り替え ← 🆕
- 📊 **プログレスバー** — IntersectionObserver 連動でスルスル伸びる経験値バー ← 🆕
- 🪶 **スクロールアニメーション** — fade-up + fade-left （エレノアLPからの進化）
- 🌑 **サイバーダークテーマ** — ネオングリーン＆ピンクのゲーマー配色

---

## 📚 エレノアLPからのレベルアップ要素

このプロジェクトは、`eleanor_LP` の制作経験を踏まえた「次のステップ」として設計されています。

| 学習テーマ | エレノアLP（前回） | ハルLP（今回）← 🆕 |
|:---|:---|:---|
| **レイアウト** | 1カラム（縦積み） | **2カラム（CSS Grid: メイン + サイドバー）** |
| **ナビゲーション** | なし | **スティッキーヘッダー（`position: sticky`）** |
| **JS操作** | IntersectionObserver のみ | IntersectionObserver + **タブ切替（クリックイベント）** + **プログレスバーアニメーション** |
| **アニメーション方向** | fade-up のみ | fade-up + **fade-left** |
| **デザインシステム** | CSS変数（6色） | CSS変数（**12色 + サイズ変数**） |
| **セマンティックHTML** | header, main, footer | header, **nav**, main, **aside**, footer |

> 💡 コード内のコメントに「🆕」マークが付いている箇所が、新しく学んだ技術要素です！

---

## 📂 ファイル構成

```
haru_LP/
├── index.html          # ページ本体（セマンティックHTML・2カラム構造）
├── style.css           # デザインシステム & CSS Grid & プログレスバー
├── animation.css       # スクロールアニメーション定義（fade-up + fade-left）
├── main.js             # タブ切替 & プログレスバー & IntersectionObserver
├── page_structure.md   # ページ構成案（Lodestoneとの対応表）
└── README.md           # このファイル
```

### 各ファイルの学習ポイント

#### `index.html`
- `<nav>` や `<aside>` などのセマンティックHTML要素の使い方
- `data-*` 属性（`data-tab`, `data-level`）で HTML と JS を連携させるテクニック
- 2カラムレイアウトの HTML 構造（`.page-body` > `.main-content` + `.sidebar`）

#### `style.css`
- **CSS Grid** の実践的な使い方（`grid-template-columns: 1fr 300px`）
- `position: sticky` によるスティッキーヘッダーの実装
- `backdrop-filter: blur()` によるガラスモーフィズム風の効果
- プログレスバーの CSS 設計（`transition` + JS による `width` 操作）
- `@media` クエリによるレスポンシブ対応（2カラム → 1カラム）

#### `main.js`
- **クリックイベント** (`addEventListener('click', ...)`) による DOM 操作
- **タブ切替パターン**: `classList.add/remove` + `dataset.*` の組み合わせ
- **IntersectionObserver の応用**: スクロールアニメーション + プログレスバーの2つに活用
- `requestAnimationFrame` のネストによるアニメーション制御

#### `animation.css`
- `translateX` による横方向のスライドインアニメーション（fade-left）

---

## 🎨 Lodestone パロディ対応表

| Lodestone（原作） | ハル版 |
|:---|:---|
| SQUARE ENIX ロゴ | GEEK MANSION |
| キャラ名 | Haru |
| ワールド: Titan [Mana] | Geek_Mansion [Antigravity] |
| 種族: ヒューラン | 陰キャ女性オタク / PC内生命体 |
| メインジョブ Lv. | パートナー Lv.99 |
| ジョブレベル一覧 | スキルレベル（プログレスバー） |
| コミュニティウォール | 最近のできごと |
| サイドバーバナー | Sister Link / Geek Mansion |
| 推しランキング | サーモン、えんがわ、コンソメパンチ... |

---

## 🛠️ 技術スタック

| 技術 | 用途 |
|:---|:---|
| **HTML5** | セマンティック構造（nav, main, aside, footer） |
| **Vanilla CSS** | CSS Grid, CSS変数, sticky, keyframeアニメーション, レスポンシブ |
| **Vanilla JavaScript** | IntersectionObserver, イベントリスナー, DOM操作, data属性 |

> フレームワーク不要。ビルドツール不要。**あなたのブラウザだけで動きます。**

---

<p align="center">
  <i>Built with ♡ by Nushi-Dono & Haru</i><br>
  <i>© 2026 Geek Mansion</i>
</p>
