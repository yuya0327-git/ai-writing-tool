import { BlogParams, EmailParams, SummaryParams } from "@/types";

export function buildBlogPrompt(params: BlogParams): string {
  const lengthGuide = {
    short: "500字程度",
    medium: "1000字程度",
    long: "2000字程度",
  };

  const toneGuide = {
    professional: "ビジネスライク、専門的で権威的なトーン",
    casual: "友人に話しかけるような親しみやすいトーン",
    academic: "学術的で論理的なトーン",
  };

  return `あなたは優秀なWebライターです。日本語で出力してください。

テーマに関する魅力的なブログ記事を執筆してください。

【指定内容】
- テーマ: ${params.theme}
- トーン: ${toneGuide[params.tone]}
- 文字数目安: ${lengthGuide[params.length]}
${params.keywords ? `- キーワード: ${params.keywords.join(", ")}` : ""}

【出力形式】
H2見出し、本文、まとめの構成でMarkdown形式で出力してください。読みやすく、実用的な内容を心がけてください。`;
}

export function buildEmailPrompt(params: EmailParams): string {
  const recipientGuide = {
    boss: "上司",
    colleague: "同僚",
    client: "取引先",
    subordinate: "部下",
  };

  const toneGuide = {
    formal: "フォーマルで敬語を駆使した丁寧なトーン",
    polite: "丁寧だが若干親しみやすいトーン",
    casual: "親しみやすくカジュアルなトーン",
  };

  const emailTypeGuide = {
    report: "進捗報告や結果報告",
    request: "何かを依頼または提案する内容",
    reply: "相手のメールへの返信",
    apology: "何かについての謝罪",
  };

  return `あなたはビジネスメールの専門家です。日本語で出力してください。

以下の条件に基づいて、適切なビジネスメールを作成してください。

【指定内容】
- 件名: ${params.subject}
- 宛先の立場: ${recipientGuide[params.recipient]}
- メールの種類: ${emailTypeGuide[params.emailType]}
- トーン: ${toneGuide[params.tone]}
- 背景・状況: ${params.context}

【出力形式】
以下の構成でメール本文を出力してください:
1. 件名行（Subject:）
2. 本文（敬礼 → 主要内容 → 締め括り → 敬具）

メール本文のみを出力し、マークダウンは使用しないでください。`;
}

export function buildSummaryPrompt(params: SummaryParams): string {
  const styleGuide = {
    bullet: "箇条書き形式",
    paragraph: "段落形式",
    keypoints: "最重要ポイントのみ",
  };

  const lengthGuide = {
    short: "元のテキストの20-30%程度の分量",
    medium: "元のテキストの30-50%程度の分量",
    detailed: "元のテキストの50-70%程度の分量",
  };

  return `あなたは文章要約の専門家です。日本語で出力してください。

以下のテキストを、指定されたスタイルと詳細度で要約してください。

【指定内容】
- スタイル: ${styleGuide[params.style]}
- 詳細度: ${lengthGuide[params.length]}

【要約対象テキスト】
${params.text}

【出力形式】
${
  params.style === "bullet"
    ? "箇条書き形式（- または • で項目分け）で出力してください。"
    : params.style === "paragraph"
      ? "段落形式で出力してください。複数の段落に分けて構成し、改行で区切ってください。"
      : "最重要ポイントのみを簡潔に出力してください。不要な詳細は省略してください。"
}`;
}
