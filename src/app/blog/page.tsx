"use client";

import { useState } from "react";
import { BlogForm } from "@/components/blog/BlogForm";
import { BlogOutput } from "@/components/blog/BlogOutput";
import { useStreamingAI } from "@/hooks/useStreamingAI";
import { BlogParams } from "@/types";
import { Card } from "@/components/ui/Card";

export default function BlogPage() {
  const { output, isLoading, error, generate } = useStreamingAI();

  const handleGenerateBlog = async (params: BlogParams) => {
    await generate("/api/blog", params);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output).then(() => {
      alert("クリップボードにコピーしました");
    });
  };

  return (
    <div className="container mx-auto max-w-6xl p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">ブログ記事生成</h1>
        <p className="text-gray-600 mt-2">テーマを入力するだけで、SEO対応のブログ記事を自動生成します</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold mb-4">入力フォーム</h2>
          <BlogForm onSubmit={handleGenerateBlog} isLoading={isLoading} />
        </Card>

        <Card className="lg:min-h-96">
          <BlogOutput
            output={output}
            isLoading={isLoading}
            error={error}
            onCopy={handleCopy}
          />
        </Card>
      </div>
    </div>
  );
}
