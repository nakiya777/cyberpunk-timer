# Cyberpunk Timer

近未来的なサイバーパンク風のタイマーアプリです。Next.js、Tailwind CSS、Three.jsで構築されています。

## 機能

- スタート/ストップ/リセット機能
- ミリ秒単位の高精度タイマー
- サイバーパンク風の美しいUI
- グローエフェクトとアニメーション
- **3Dワイヤーフレーム地球儀**: タイマー開始時に画面中央で回転するネオンブルー/パープルの地球儀

## セットアップ

依存関係をインストール:

```bash
npm install
```

## 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## ビルド

```bash
npm run build
npm start
```

## 技術スタック

- **Next.js 14** - Reactフレームワーク
- **TypeScript** - 型安全性
- **Tailwind CSS** - スタイリング
- **Three.js** - 3Dグラフィックス
- **React Three Fiber** - Three.jsのReactラッパー
- **@react-three/drei** - React Three Fiberのユーティリティ

## GitHubへのプッシュ

1. GitHubで新しいリポジトリを作成します
2. 以下のコマンドを実行してリモートリポジトリを追加し、プッシュします:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

`YOUR_USERNAME`と`YOUR_REPO_NAME`を実際のGitHubユーザー名とリポジトリ名に置き換えてください。

