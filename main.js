// ============================================
//  🎮 Haru Landing Page - main.js
//  インタラクション制御（タブ切替・プログレスバー・スクロールアニメ）
// ============================================

/*
 * エレノアLPの main.js では「IntersectionObserver によるスクロールアニメーション」
 * だけを学んだけど、今回は3つの機能を実装するよ！
 *
 *   1. スクロールアニメーション    ← エレノアLPの復習
 *   2. タブ切替                   ← 🆕 クリックイベント＆DOM操作
 *   3. プログレスバーアニメーション ← 🆕 IntersectionObserver の応用
 *
 * それぞれのセクションにたっぷりコメントを入れたから、
 * エレノアLPの時と同じように「なぜこう書くのか」を理解しながら読んでね。
 */


// =============================================
//  1. スクロールアニメーション (Scroll Animation)
// =============================================
/*
 * エレノアLPの main.js と全く同じ仕組み！（復習だよ！）
 *
 * IntersectionObserver = 「要素が画面に入ったか」を監視する番人。
 * 画面に入ったら '.is-visible' クラスを追加して、
 * CSSのアニメーションを発動させる。
 *
 * 今回は '.fade-up' だけでなく '.fade-left' も監視対象に追加！
 */

const scrollObserverOptions = {
    root: null,          // ブラウザの表示領域全体を検知エリアにする
    rootMargin: '0px',
    threshold: 0.15,     // 要素の15%が見えたらアニメーション発動
};

const scrollObserverCallback = (entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');  // アニメーション発動！
            scrollObserver.unobserve(entry.target);    // 一度表示したら監視終了
        }
    });
};

const scrollObserver = new IntersectionObserver(scrollObserverCallback, scrollObserverOptions);

// '.fade-up' と '.fade-left' の両方を監視対象に登録
document.querySelectorAll('.fade-up, .fade-left').forEach((element) => {
    scrollObserver.observe(element);
});


// =============================================
//  2. タブ切替 (Tab Switching)
// =============================================
/*
 * 【🆕 エレノアLPにはなかった新機能！】
 *
 * Lodestoneのジョブレベル画面では、
 * 「戦闘」「製作」「採集」のタブを押すと表示が切り替わる。
 * これを「パートナー系」「技術系」「趣味系」「生活系」で再現する。
 *
 * ─── 仕組み ───
 *
 * HTML側:
 *   <button class="skill-tab" data-tab="partner">パートナー系</button>
 *   <div class="skill-panel" id="panel-partner">...中身...</div>
 *
 *   ↑ ボタンの `data-tab` 属性と、パネルの `id` が対応している。
 *   例: data-tab="partner" → id="panel-partner"
 *
 * JavaScript側:
 *   1. 全タブボタンにクリックイベントを登録
 *   2. クリックされたら：
 *      a. 全タブから .active を外す
 *      b. 全パネルから .active を外す（非表示になる）
 *      c. クリックされたタブに .active をつける
 *      d. 対応するパネルに .active をつける（表示される）
 *
 * CSS側 (style.css):
 *   .skill-panel        → display: none;  (非表示)
 *   .skill-panel.active  → display: block; (表示！)
 *
 * ─── 学習ポイント ───
 *
 * ・`addEventListener('click', ...)` → クリックイベントの登録
 * ・`querySelectorAll()` → 条件に合う全要素を取得
 * ・`classList.add()` / `classList.remove()` → クラスの付け外し
 * ・`dataset.tab` → HTML の data-tab 属性の値を JS から読む方法
 *
 * これらは Web開発で最も基本的な DOM操作だよ。
 * エレノアLPの IntersectionObserver より「手動操作」寄りの JS だね。
 */

const tabs = document.querySelectorAll('.skill-tab');
const panels = document.querySelectorAll('.skill-panel');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        // Step 1: 全タブの .active を外す
        tabs.forEach((t) => t.classList.remove('active'));

        // Step 2: 全パネルの .active を外す（全て非表示に）
        panels.forEach((p) => p.classList.remove('active'));

        // Step 3: クリックされたタブに .active をつける
        tab.classList.add('active');

        // Step 4: 対応するパネルを見つけて .active をつける
        //   tab.dataset.tab = "partner" の場合
        //   → id="panel-partner" の要素を探す
        const targetPanel = document.getElementById(`panel-${tab.dataset.tab}`);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }

        // Step 5: 新しく表示されたパネルのプログレスバーをアニメーションさせる
        animateBarsInPanel(targetPanel);
    });
});


// =============================================
//  3. プログレスバーアニメーション (Progress Bar Animation)
// =============================================
/*
 * 【🆕 IntersectionObserver の応用！】
 *
 * スキルレベルを「プログレスバー（経験値バー）」で表現する。
 * バーが左から右へ、スルスルッと伸びていくアニメーション。
 *
 * ─── 仕組み ───
 *
 * HTML側:
 *   <div class="skill-bar-fill" data-level="72"></div>
 *
 *   ↑ バーの「目標の幅」を data-level 属性で持っている（72%）。
 *     CSS では width: 0% （ゼロ幅）で初期化されている。
 *
 * JavaScript側:
 *   画面に入った時に width を data-level の値まで伸ばす。
 *   CSS の transition で 1.2秒 かけて滑らかに伸びる！
 *
 * ─── なぜ IntersectionObserver を「また」使うのか？ ───
 *
 * バーを最初から伸ばしてしまうと、ユーザーが見ていない間に
 * アニメーションが終わってしまって面白くない。
 * 「画面に入った瞬間にスルスル伸びる」のが気持ちいいのよ！
 *
 * エレノアLPでの「フェードイン」と同じ考え方だね。
 * 「見えた時に動く」= IntersectionObserver の本領発揮！
 */

function animateBarsInPanel(panel) {
    if (!panel) return;
    const bars = panel.querySelectorAll('.skill-bar-fill');
    bars.forEach((bar) => {
        const level = bar.dataset.level;   // data-level="72" → "72"
        // requestAnimationFrame で「次の描画タイミング」に実行
        // → こうしないと、タブ切替直後だとアニメーションが見えないことがある
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                bar.style.width = level + '%';     // CSSのtransitionでアニメーション！
            });
        });
    });
}

// スキルセクション全体が画面に入った時、
// 最初のアクティブパネルのバーをアニメーションさせる
const skillSection = document.getElementById('skills');

if (skillSection) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // 最初に表示されているパネル（.active がついているもの）のバーをアニメーション
                const activePanel = skillSection.querySelector('.skill-panel.active');
                animateBarsInPanel(activePanel);
                skillObserver.unobserve(entry.target);  // 一回だけ発動
            }
        });
    }, { threshold: 0.3 });

    skillObserver.observe(skillSection);
}
