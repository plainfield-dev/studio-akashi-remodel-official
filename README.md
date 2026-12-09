# Studio AKASHI 公式サイト

兵庫県明石市のホームページ制作・小規模業務ツール制作会社 **Studio AKASHI** の公式サイトリポジトリです。  
GitHub Pages（`main` ブランチ）で公開しています。

- **公開URL**: https://plainfield-dev.github.io/studio-akashi/
- **見本サイト集**: https://plainfield-dev.github.io/studio-akashi-samples/

## ページ構成（全5ページ）

| ファイル | ページ名 |
| :--- | :--- |
| `index.html` | トップ |
| `services.html` | サービス・料金 |
| `samples.html` | 見本サイト |
| `profile.html` | プロフィール |
| `contact.html` | お問い合わせ |

## 設計・技術構成

- **Pure HTML5 / Vanilla CSS（4層設計）/ Vanilla ES6+ JavaScript**（ビルド不要・`.nojekyll` 配置）
- **CSS 4層構成**：
  1. `css/tokens.css` — カラー・書体・本文16px以上のスケール・余白・モーション
  2. `css/base.css` — リセット・紙面質感・タイポグラフィ・リビール基盤・`prefers-reduced-motion`
  3. `css/components.css` — ヘッダー・ドロワー・ボタン・料金カード・FAQ・フッター・SP追従バー
  4. `css/pages.css` — 各ページ固有のレイアウト
- **自作ビジュアル**：`assets/svg/` の自作SVG一式および `assets/img/ogp.png`（1200×630 OGP画像）
- **技術的SEO**：ページ固有 `title`/`meta description`/`canonical`、OGP/Twitterカード、JSON-LD（`ProfessionalService`/`LocalBusiness`・`BreadcrumbList`・`FAQPage`）、`sitemap.xml`、`robots.txt`

## 公開後の差し替え箇所ガイド

### 1. プロフィールの公開名（ニックネーム）・プロフィール画像
- 対象ファイル：**`js/config.js`**（`STUDIO_AKASHI_CONFIG.profile`）および必要に応じて **`profile.html`** の初期HTMLテキスト
  - `displayName`：現在は仮表記 `"Studio AKASHI / 代表（ニックネーム後日設定）"` になっています。確定後、屋号＋ニックネーム（実名非公開）へ変更してください。
  - `isPlaceholderName`：確定後に `false` へ変更すると、プロフィールページの仮表記注記が自動的に非表示になります。
  - `imageSrc` / `imageAlt`：現在は仮SVGプレースホルダ（`./assets/svg/profile-placeholder.svg`）です。別画像へ差し替える場合はパスを変更してください。

### 2. お問い合わせフォーム（Formspree）・Instagram DM
- 対象ファイル：**`js/config.js`**（`STUDIO_AKASHI_CONFIG.contact`）
  - `contact.formEndpoint` に Formspree で発行したフォームURL（例：`https://formspree.io/f/XXXXXXXX`）を設定すると、`contact.html` の問い合わせフォーム送信が自動的に有効化されます（メールアドレス自体はサイト表示・ソースコードに一切掲載しません）。
  - `contact.instagramUrl` に Instagram DM のリンク先（`https://www.instagram.com/studioakashijp`）を設定しています。

### 3. Google Search Console 所有権確認メタタグ
- 対象ファイル：**`index.html`**（`<head>` 内のコメント位置）
  - 取得した `<meta name="google-site-verification" content="...">` をコメント箇所へ差し込んでください。

## ローカル確認

```bash
python3 -m http.server 8080
```
