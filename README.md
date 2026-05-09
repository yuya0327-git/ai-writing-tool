This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

### Vercel デプロイ手順

1. **GitHub リポジトリに接続**
   - [Vercel](https://vercel.com) にログイン
   - 新規プロジェクトを作成して、このリポジトリを選択

2. **環境変数を設定**
   - Vercel プロジェクト設定画面で「Settings」→「Environment Variables」に進む
   - 以下の環境変数を追加：
     ```
     GEMINI_API_KEY=your_gemini_api_key_here
     ```

3. **Gemini API キーを取得**
   - [Google AI Studio](https://aistudio.google.com/app/apikey) にアクセス
   - 「Get API Key」から新しいキーを生成
   - キーをコピーして Vercel の環境変数に設定

4. **デプロイ**
   - Vercel が自動でビルド・デプロイを実行
   - デプロイ完了後、割り当てられた URL にアクセス

### 環境変数チェック

本アプリケーションは環境変数 `GEMINI_API_KEY` が未設定の場合、API 呼び出し時に日本語エラーメッセージ「環境変数GEMINI_API_KEYが設定されていません」を返します。

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
