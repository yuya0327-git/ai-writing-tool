"use client";

import { useState } from "react";
import { SummaryForm } from "@/components/summary/SummaryForm";
import { SummaryOutput } from "@/components/summary/SummaryOutput";
import { useStreamingAI } from "@/hooks/useStreamingAI";
import { SummaryParams } from "@/types";
import { Card } from "@/components/ui/Card";

export default function SummaryPage() {
  const { output, isLoading, error, generate } = useStreamingAI();

  const handleGenerateSummary = async (params: SummaryParams) => {
    await generate("/api/summary", params);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output).then(() => {
      alert("クリップボードにコピーしました");
    });
  };

  return (
    <div className="container mx-auto max-w-6xl p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">記事要約</h1>
        <p className="text-gray-600 mt-2">長い記事やニュースを要約します。テキストを貼り付けるだけで効率的に情報を整理できます</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold mb-4">入力フォーム</h2>
          <SummaryForm onSubmit={handleGenerateSummary} isLoading={isLoading} />
        </Card>

        <Card className="lg:min-h-96">
          <SummaryOutput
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
