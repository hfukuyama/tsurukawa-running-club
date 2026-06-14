# Tsurukawa Running Club 活動記録ページ

## 概要

このサイトは、Tsurukawa Running Club の活動記録をチーム内で仮共有するための静的HPです。Laravel や Vue は使わず、GitHub Pages で公開しやすい `index.html`、`styles.css`、`script.js` の構成にしています。

## ファイル構成

- `index.html`: サイト本体。チーム紹介、活動記録、参加案内を記述します。
- `styles.css`: 全体の見た目、レスポンシブ対応、カード表示を管理します。
- `script.js`: 活動記録の簡易フィルターを管理します。
- `assets/trc-logo.jpg`: ヘッダーのクラブロゴです。
- `assets/hero-team.jpg`: トップ画面のメイン写真です。
- `assets/record-latest.jpg`、`assets/record-group.jpg`、`assets/record-pair.jpg`: 活動記録カードの写真です。
- `docs/activity-page.md`: このドキュメントです。

## 活動記録の更新方法

1. `index.html` の `<section id="records">` 内にある `record-card` をコピーします。
2. `time` の日付、タイトル、距離、ペース、参加人数、コメント、場所を変更します。
3. 写真を差し替える場合は、`img` の `src` と `alt` を変更します。
4. `data-category` は、朝ランなら `morning`、ロング走なら `long`、分類しない場合は既存フィルターに合わせて調整します。

投稿・保存機能は今回の範囲外です。将来追加する場合は、Googleフォーム、ヘッドレスCMS、またはLaravelなどのバックエンド導入を検討してください。

## 画像の差し替え方法

ヘッダーのロゴを変える場合は `assets/trc-logo.jpg` を同じファイル名で差し替えます。トップ画面の集合写真を変える場合は `assets/hero-team.jpg` を差し替えます。

活動記録カードの写真を変える場合は、`assets/record-latest.jpg`、`assets/record-group.jpg`、`assets/record-pair.jpg` を差し替えます。縦長写真で顔が切れる場合は、`styles.css` の `record-photo-*` の `object-position` を調整します。

GitHub Pagesで読み込めるよう、HTMLとCSSでは `./assets/...` の相対パスを使っています。画像を差し替える場合も、ファイル名を維持するとコード変更なしで更新できます。

## GitHub Pages 公開手順

GitHubで新規リポジトリ `tsurukawa-running-team` を作成した後、ローカルで次を実行します。

```bash
git remote add origin git@github.com:<GitHubユーザー名>/tsurukawa-running-team.git
git branch -M main
git push -u origin main
```

GitHub上で次を設定します。

1. リポジトリの `Settings` を開きます。
2. 左メニューの `Pages` を開きます。
3. `Build and deployment` の `Source` を `Deploy from a branch` にします。
4. `Branch` を `main`、フォルダを `/root` にして保存します。
5. 数分後に `https://<GitHubユーザー名>.github.io/tsurukawa-running-team/` で確認します。

## 確認項目

- PCとスマートフォンの幅でレイアウトが崩れていないこと。
- `index.html` から `./styles.css` と `./script.js` が読み込めること。
- GitHub Pages公開後に画像、ボタン、活動記録カードが表示されること。
- 連絡先の `sample@example.com` を正式公開前に実際の連絡先へ差し替えること。
