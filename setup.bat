@echo off
echo ========================================
echo React + Node.js + PostgreSQL 開発環境セットアップ
echo ========================================
echo.

echo 🚀 依存関係のインストールを開始します...
echo.

echo 📦 ルートの依存関係をインストール中...
call npm install
if %errorlevel% neq 0 (
    echo ❌ ルートの依存関係のインストールに失敗しました
    pause
    exit /b 1
)

echo 📦 フロントエンドの依存関係をインストール中...
call npm install --workspace=frontend
if %errorlevel% neq 0 (
    echo ❌ フロントエンドの依存関係のインストールに失敗しました
    pause
    exit /b 1
)

echo 📦 バックエンドの依存関係をインストール中...
call npm install --workspace=backend
if %errorlevel% neq 0 (
    echo ❌ バックエンドの依存関係のインストールに失敗しました
    pause
    exit /b 1
)

echo.
echo ✅ 依存関係のインストールが完了しました！
echo.

echo 📋 次のステップ:
echo 1. PostgreSQLがインストールされていることを確認
echo 2. データベース 'node_prj_db' を作成
echo 3. backend/env.example を .env にコピーして設定
echo 4. npm run setup:db --workspace=backend を実行
echo 5. npm run dev でアプリケーションを起動
echo.

echo 🎉 セットアップが完了しました！
echo.
pause
