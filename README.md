# KaraokePro — React / Node.js Full-Stack Platform

> **Interactive Entertainment Platform** — 楽曲検索、プレイリスト、歌唱履歴、ルーム管理をReact / Node.js / PostgreSQLで構成したフルスタック・カラオケアプリケーションです。
>
> **Stack:** React · TypeScript · Node.js · Express · PostgreSQL · Zustand · Vitest · Jest

## Architecture

```text
React / TypeScript UI
        │
        ▼
 Node.js / Express API
        │
        ├── Users
        ├── Songs
        ├── Rooms
        └── Playlists / History
        │
        ▼
    PostgreSQL
```

## Engineering Focus

- React / Node.jsによるフルスタック構成
- TypeScriptとZustandによるフロントエンド状態管理
- PostgreSQLを利用した業務データモデル
- Vitest / Jestによるフロント・バック双方のテスト
- Vercelを意識したデプロイ構成
- Framer Motionを利用したインタラクティブUI

## Portfolio Context

This repository represents the **Node.js Full-Stack / Interactive UI** track of my portfolio. The generic repository name is historical; the implemented product is KaraokePro.

## ✨ 主な機能

### 🎵 カラオケ機能
- **リアルタイム歌唱**: 高品質な音声処理と歌詞表示
- **楽曲管理**: 豊富な楽曲ライブラリと検索機能
- **プレイリスト**: お気に入り楽曲の整理と管理
- **歌唱統計**: 詳細な歌唱履歴とスコア管理

### 🎨 UI/UX デザイン
- **モダンなデザイン**: グラデーションとアニメーション
- **レスポンシブ対応**: 全デバイスでの最適表示
- **ダークテーマ**: 目に優しいダークモード
- **スムーズアニメーション**: Framer Motionによる滑らかな動き

### 🔧 技術的特徴
- **TypeScript**: 型安全性の確保
- **状態管理**: Zustandによる効率的な状態管理
- **ルーティング**: React RouterによるSPA構築
- **テスト**: Vitest + Jestによる包括的テスト

## 🚀 技術スタック

### フロントエンド
- **React 18** - 最新のReactフレームワーク
- **TypeScript** - 型安全なJavaScript
- **Vite** - 高速なビルドツール
- **Vitest** - 高速なテストランナー
- **Framer Motion** - アニメーションライブラリ
- **Zustand** - 軽量状態管理
- **React Router** - ルーティング
- **Lucide React** - アイコンライブラリ

### バックエンド
- **Node.js** - JavaScriptランタイム
- **Express** - Webアプリケーションフレームワーク
- **PostgreSQL** - リレーショナルデータベース
- **Jest** - テストフレームワーク

## 📁 プロジェクト構造

```
node-prj/
├── frontend/                 # Reactフロントエンド
│   ├── src/
│   │   ├── components/      # Reactコンポーネント
│   │   │   ├── Header.tsx   # ヘッダーコンポーネント
│   │   │   └── Sidebar.tsx  # サイドバーコンポーネント
│   │   ├── pages/           # ページコンポーネント
│   │   │   └── Home.tsx     # ホームページ
│   │   ├── store/           # 状態管理
│   │   │   └── karaokeStore.ts
│   │   └── ...
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
├── backend/                  # Node.jsバックエンド
│   ├── src/
│   │   ├── controllers/     # ビジネスロジック
│   │   ├── routes/         # APIルート
│   │   ├── middleware/     # ミドルウェア
│   │   ├── database/       # データベース関連
│   │   └── ...
│   ├── package.json
│   └── env.example
├── vercel.json              # Vercel設定
├── deploy-vercel.bat        # デプロイスクリプト
├── package.json             # ルートパッケージ設定
└── README.md
```

## 🛠️ セットアップ手順

### 前提条件
- Node.js 18+ 
- PostgreSQL 12+
- npm または yarn

### 1. リポジトリのクローン
```bash
git clone <repository-url>
cd node-prj
```

### 2. 依存関係のインストール
```bash
# ルートの依存関係をインストール
npm install

# フロントエンドの依存関係をインストール
npm install --workspace=frontend

# バックエンドの依存関係をインストール
npm install --workspace=backend
```

### 3. データベースのセットアップ

#### PostgreSQLのインストール
- [PostgreSQL公式サイト](https://www.postgresql.org/download/)からダウンロード
- または Docker を使用:
```bash
docker run --name postgres-db -e POSTGRES_PASSWORD=your_password -p 5432:5432 -d postgres:15
```

#### データベースの作成
```sql
CREATE DATABASE karaoke_pro_db;
CREATE USER karaoke_user WITH ENCRYPTED PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE karaoke_pro_db TO karaoke_user;
```

#### 環境変数の設定
```bash
cd backend
cp env.example .env
```

`.env`ファイルを編集して、データベース接続情報を設定:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=karaoke_pro_db
DB_USER=karaoke_user
DB_PASSWORD=your_password
```

#### データベースの初期化
```bash
npm run setup:db --workspace=backend
```

### 4. アプリケーションの起動

#### 開発モード（フロントエンド + バックエンド同時起動）
```bash
npm run dev
```

#### 個別起動
```bash
# バックエンドのみ
npm run dev:backend

# フロントエンドのみ
npm run dev:frontend
```

## 🌐 アクセスURL

- **フロントエンド**: http://localhost:3000
- **バックエンドAPI**: http://localhost:5000
- **ヘルスチェック**: http://localhost:5000/health

## 🚀 Vercel デプロイ

### 1. デプロイ準備
```bash
# デプロイスクリプトを実行
deploy-vercel.bat

# または手動で実行
npm run install:all
npm run build --workspace=frontend
```

### 2. Vercel CLI のインストール
```bash
npm install -g vercel
```

### 3. Vercel にログイン
```bash
vercel login
```

### 4. デプロイ実行
```bash
vercel --prod
```

### 5. 環境変数の設定
Vercelダッシュボードで以下の環境変数を設定:
- `NODE_ENV`: production
- データベース接続情報（本番環境用）

## 🧪 テストの実行

### フロントエンド（Vitest）
```bash
# テスト実行
npm run test --workspace=frontend

# テストUI
npm run test:ui --workspace=frontend

# カバレッジ付きテスト
npm run test:coverage --workspace=frontend
```

### バックエンド（Jest）
```bash
# テスト実行
npm run test --workspace=backend

# ウォッチモード
npm run test:watch --workspace=backend

# カバレッジ付きテスト
npm run test:coverage --workspace=backend
```

## 📚 API エンドポイント

### ユーザー管理
- `GET /api/users` - 全ユーザー取得
- `GET /api/users/:id` - 特定ユーザー取得
- `POST /api/users` - ユーザー作成
- `PUT /api/users/:id` - ユーザー更新
- `DELETE /api/users/:id` - ユーザー削除

### カラオケ機能
- `GET /api/songs` - 楽曲一覧取得
- `GET /api/songs/:id` - 楽曲詳細取得
- `POST /api/rooms` - カラオケルーム作成
- `GET /api/rooms/:id` - ルーム情報取得

### ヘルスチェック
- `GET /health` - サーバー状態確認

## 🔧 開発用スクリプト

```bash
# 全ワークスペースのビルド
npm run build

# 全ワークスペースのテスト
npm run test

# 全依存関係のインストール
npm run install:all

# Vercelデプロイ準備
deploy-vercel.bat
```

## 🎨 デザインシステム

### カラーパレット
- **プライマリ**: #667eea (青紫)
- **セカンダリ**: #764ba2 (紫)
- **アクセント**: #f093fb (ピンク)
- **背景**: #0f172a → #1e293b → #334155 (グラデーション)
- **テキスト**: #f8fafc (白)
- **サブテキスト**: #94a3b8 (グレー)

### タイポグラフィ
- **フォント**: -apple-system, BlinkMacSystemFont, 'Segoe UI'
- **見出し**: 800 weight, 3.5rem
- **本文**: 400 weight, 1rem
- **キャプション**: 500 weight, 0.9rem

### アニメーション
- **トランジション**: 0.2s ease
- **ホバー効果**: scale(1.05), translateY(-2px)
- **ページ遷移**: Framer Motionによるスムーズアニメーション

## 🐛 トラブルシューティング

### よくある問題

#### 1. データベース接続エラー
- PostgreSQLサービスが起動しているか確認
- 環境変数の設定を確認
- ファイアウォール設定を確認

#### 2. ポート競合
- 3000番ポート（フロントエンド）
- 5000番ポート（バックエンド）
- 5432番ポート（PostgreSQL）

#### 3. 依存関係の問題
```bash
# node_modulesを削除して再インストール
rm -rf node_modules
rm -rf frontend/node_modules
rm -rf backend/node_modules
npm run install:all
```

#### 4. Vercelデプロイエラー
- ビルドが成功しているか確認
- 環境変数が正しく設定されているか確認
- vercel.jsonの設定を確認

## 📝 開発ガイドライン

### コードスタイル
- ESLint + Prettier を使用
- TypeScriptの厳密モードを有効化
- コンポーネントは関数型コンポーネントを使用
- Framer Motionによるアニメーション実装

### テスト
- 新機能には必ずテストを追加
- カバレッジ80%以上を維持
- 統合テストとユニットテストの両方を実装

### コミットメッセージ
```
feat: 新機能の追加
fix: バグ修正
docs: ドキュメント更新
style: コードスタイルの変更
refactor: リファクタリング
test: テストの追加・修正
chore: その他の変更
```

## 🤝 コントリビューション

1. このリポジトリをフォーク
2. フィーチャーブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📄 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## 🆘 サポート

問題が発生した場合や質問がある場合は、以下の方法でサポートを受けることができます：

- Issueを作成
- ドキュメントを確認
- コミュニティフォーラムを利用

---

**🎤 最高のカラオケ体験を、あなたの手元に！ 🎉**
