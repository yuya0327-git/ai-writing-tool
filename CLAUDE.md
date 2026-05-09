# AI ライティングツール

生成AIを活用したWebベースのライティング支援ツール。

## 機能

- **ブログ記事生成** - テーマを入力するとSEO対応のブログ記事を自動生成
- **メール文章作成** - 件名と背景説明から相手に応じたビジネスメールを生成
- **記事要約** - 長い記事やテキストを効率的に要約

## 技術スタック

- **フレームワーク**: Next.js 14+ (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **AI API**: Google Gemini API (gemini-1.5-flash)
- **マークダウン**: react-markdown

## プロジェクト構成

```
src/
├── app/                          # ページ・API ルート
│   ├── layout.tsx                # グローバルレイアウト
│   ├── page.tsx                  # ダッシュボード
│   ├── blog/page.tsx             # ブログ生成ページ
│   ├── email/page.tsx            # メール作成ページ
│   ├── summary/page.tsx          # 要約ページ
│   └── api/
│       ├── blog/route.ts
│       ├── email/route.ts
│       └── summary/route.ts
├── components/
│   ├── layout/                   # Header, Sidebar
│   ├── ui/                       # Button, Input, Card等
│   ├── blog/                     # BlogForm, BlogOutput
│   ├── email/                    # EmailForm, EmailOutput
│   └── summary/                  # SummaryForm, SummaryOutput
├── hooks/
│   └── useStreamingAI.ts         # ストリーミングフック
├── lib/
│   ├── gemini.ts                 # Gemini APIクライアント
│   └── prompts.ts                # プロンプトテンプレート
└── types/index.ts                # 型定義
```

## セットアップ

1. Gemini API キーを取得: https://aistudio.google.com/app/apikey
2. `.env.local` を作成し API キーを設定:
   ```
   GEMINI_API_KEY=your_key_here
   ```
3. 開発サーバー起動:
   ```
   npm run dev
   ```
4. http://localhost:3000 でアクセス

## API ルート

### POST /api/blog
ブログ記事を生成。ストリーミングレスポンス。

### POST /api/email
ビジネスメールを生成。ストリーミングレスポンス。

### POST /api/summary
テキストを要約。ストリーミングレスポンス。

## 今後の拡張

- ユーザー認証・ダッシュボード機能
- 生成履歴の保存
- テンプレートのカスタマイズ
- 複数言語対応
- バッチ処理機能
