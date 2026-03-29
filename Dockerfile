FROM node:20.18-alpine

WORKDIR /app

# 依存関係ファイルのコピー
COPY package*.json ./

# 確実に同じバージョンをインストール (npm install より安全)
RUN npm ci

# 全ソースコードのコピー
COPY . .

# Vite 開発サーバーのポート
EXPOSE 5173

# 開発サーバー起動 (--host で外部アクセス許可)
CMD ["npm", "run", "dev", "--", "--host"]
