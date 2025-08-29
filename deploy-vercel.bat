@echo off
echo ========================================
echo KaraokePro システム Vercel デプロイ
echo ========================================
echo.

echo 🚀 デプロイプロセスを開始します...
echo.

echo 📦 依存関係をインストール中...
call npm run install:all
if %errorlevel% neq 0 (
    echo ❌ 依存関係のインストールに失敗しました
    pause
    exit /b 1
)

echo.
echo 🔨 フロントエンドをビルド中...
call npm run build --workspace=frontend
if %errorlevel% neq 0 (
    echo ❌ フロントエンドのビルドに失敗しました
    pause
    exit /b 1
)

echo.
echo ✅ ビルドが完了しました！
echo.

echo 📋 次のステップ:
echo 1. Vercel CLIがインストールされていることを確認
echo 2. vercel login でログイン
echo 3. vercel --prod でデプロイ
echo.

echo 🎯 Vercel CLIがインストールされていない場合:
echo npm install -g vercel
echo.

echo 🌐 デプロイ後は以下のURLでアクセス可能:
echo https://your-project-name.vercel.app
echo.

echo 🎉 デプロイ準備が完了しました！
echo.
pause
