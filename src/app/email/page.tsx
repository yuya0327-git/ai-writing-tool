"use client";

import { useState } from "react";
import { EmailForm } from "@/components/email/EmailForm";
import { EmailOutput } from "@/components/email/EmailOutput";
import { useStreamingAI } from "@/hooks/useStreamingAI";
import { EmailParams } from "@/types";
import { Card } from "@/components/ui/Card";

export default function EmailPage() {
  const { output, isLoading, error, generate } = useStreamingAI();

  const handleGenerateEmail = async (params: EmailParams) => {
    await generate("/api/email", params);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output).then(() => {
      alert("クリップボードにコピーしました");
    });
  };

  return (
    <div className="container mx-auto max-w-6xl p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">メール文章作成</h1>
        <p className="text-gray-600 mt-2">ビジネスメールを自動生成します。件名と状況を入力するだけで、相手に応じた適切なメールを作成できます</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold mb-4">入力フォーム</h2>
          <EmailForm onSubmit={handleGenerateEmail} isLoading={isLoading} />
        </Card>

        <Card className="lg:min-h-96">
          <EmailOutput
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
