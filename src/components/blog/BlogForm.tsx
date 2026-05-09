"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { BlogParams } from "@/types";

interface BlogFormProps {
  onSubmit: (params: BlogParams) => void;
  isLoading: boolean;
}

export const BlogForm: React.FC<BlogFormProps> = ({ onSubmit, isLoading }) => {
  const [theme, setTheme] = useState("");
  const [tone, setTone] = useState<BlogParams["tone"]>("professional");
  const [length, setLength] = useState<BlogParams["length"]>("medium");
  const [keywords, setKeywords] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!theme.trim()) {
      alert("テーマを入力してください");
      return;
    }
    onSubmit({
      theme: theme.trim(),
      tone,
      length,
      keywords: keywords.trim() ? keywords.split(",").map((k) => k.trim()) : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        label="テーマ"
        placeholder="例: AI時代のライティングスキル"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        disabled={isLoading}
        className="min-h-20"
      />

      <Select
        label="トーン"
        value={tone}
        onChange={(e) => setTone(e.target.value as BlogParams["tone"])}
        disabled={isLoading}
        options={[
          { value: "professional", label: "プロフェッショナル" },
          { value: "casual", label: "カジュアル" },
          { value: "academic", label: "学術的" },
        ]}
      />

      <Select
        label="文字数目安"
        value={length}
        onChange={(e) => setLength(e.target.value as BlogParams["length"])}
        disabled={isLoading}
        options={[
          { value: "short", label: "短め（500字）" },
          { value: "medium", label: "標準（1000字）" },
          { value: "long", label: "詳細（2000字）" },
        ]}
      />

      <Input
        label="キーワード（オプション）"
        placeholder="例: AI, ライティング, 効率化"
        value={keywords}
        onChange={(e) => setKeywords(e.target.value)}
        disabled={isLoading}
      />

      <Button type="submit" size="lg" isLoading={isLoading} className="w-full">
        {isLoading ? "生成中..." : "ブログ記事を生成"}
      </Button>
    </form>
  );
};
