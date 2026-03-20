# my-univ-portfolio

28年卒の新卒就職活動用のポートフォリオサイト

## 技術スタック

- Vue 3 + Vite
- Vue Router
- Bootstrap 5
- Docker (Node.js 20-alpine)
- GitHub Pages (GitHub Actions によって自動デプロイ)

## ローカル開発

### Docker を使う場合（推奨）

```bash
docker compose up
```

ブラウザで http://localhost:5173 にアクセスしてください。

### Node.js を直接使う場合

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

## デプロイ

`main` ブランチにプッシュすると、GitHub Actions が自動的にビルドして GitHub Pages にデプロイします。
