# Sonozaki

企業Webサイト（コーポレートサイト）

## 技術スタック

- **ビルドツール**: Gulp 5.0
- **HTMLテンプレート**: Pug
- **CSSプリプロセッサ**: Sass (SCSS)
- **JavaScript**: jQuery + Vanilla JS
- **開発サーバー**: BrowserSync
- **CSS設計**: BEM (Block Element Modifier)

## プロジェクト構成

```
sonozaki/
├── src/sonozaki/          # ソースファイル
│   ├── pug/              # Pugテンプレート
│   │   ├── common/       # ヘッダー・フッター等
│   │   └── top/          # トップページ各セクション
│   ├── sass/             # Sassファイル
│   │   ├── global/       # 変数・ミックスイン
│   │   ├── common/       # 共通スタイル
│   │   └── top/          # トップページスタイル
│   ├── js/               # JavaScriptファイル
│   └── img/              # 画像ファイル
└── dest/                  # ビルド出力先
```

## セットアップ

### 必要な環境
- Node.js 14.x 以上

### インストール
```bash
npm install
```

## 開発

### 開発サーバー起動
```bash
gulp
```
ブラウザが自動的に開き、ファイルの変更を監視してライブリロードが実行されます。

### 個別タスク実行
```bash
gulp pug      # Pugのコンパイル
gulp sass     # Sassのコンパイル
gulp img      # 画像の最適化
gulp js       # JavaScriptの圧縮
```

## ビルド機能

- **Pug**: HTMLへのコンパイル
- **Sass**: CSSへのコンパイル + Autoprefixer + Minify
- **JavaScript**: Uglify圧縮
- **画像**: mozjpeg/optipngによる最適化
- **BrowserSync**: 自動リロード

## ブラウザサポート

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)


### BEM命名規則
```
.block
.block__element
.block--modifier
```

### ファイル命名
- Pugの部分ファイル: `_filename.pug`（アンダースコアで開始）
- Sassファイル: 用途に応じて整理
