"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { SummaryParams } from "@/types";

interface SummaryFormProps {
  onSubmit: (params: SummaryParams) => void;
  isLoading: boolean;
}

export const SummaryForm: React.FC<SummaryFormProps> = ({ onSubmit, isLoading }) => {
  const [text, setText] = useState("");
  const [style, setStyle] = useState<SummaryParams["style"]>("bullet");
  const [length, setLength] = useState<SummaryParams["length"]>("medium");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      alert("テキストを入力してください");
      return;
    }
    onSubmit({
      text: text.trim(),
      style,
      length,
    });
  };

  const charCount = text.length;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Textarea
          label="テキスト（300字以上推奨）"
          placeholder="ニュース記事やブログ、メール本文など、要約したいテキストを貼り付けてください"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isLoading}
          className="min-h-48"
        />
        <p className="text-xs text-gray-500 mt-1">{charCount}文字</p>
      </div>

      <Select
        label="まとめ形式"
        value={style}
        onChange={(e) => setStyle(e.target.value as SummaryParams["style"])}
        disabled={isLoading}
        options={[
          { value: "bullet", label: "箇条書き" },
          { value: "paragraph", label: "段落形式" },
          { value: "keypoints", label: "要点のみ" },
        ]}
      />

      <Select
        label="詳細度"
        value={length}
        onChange={(e) => setLength(e.target.value as SummaryParams["length"])}
        disabled={isLoading}
        options={[
          { value: "short", label: "簡潔（20-30%）" },
          { value: "medium", label: "標準（30-50%）" },
          { value: "detailed", label: "詳細（50-70%）" },
        ]}
      />

      <Button type="submit" size="lg" isLoading={isLoading} className="w-full">
        {isLoading ? "要約中..." : "要約を生成"}
      </Button>
    </form>
  );
};
