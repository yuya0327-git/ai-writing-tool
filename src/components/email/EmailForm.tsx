"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { EmailParams } from "@/types";

interface EmailFormProps {
  onSubmit: (params: EmailParams) => void;
  isLoading: boolean;
}

export const EmailForm: React.FC<EmailFormProps> = ({ onSubmit, isLoading }) => {
  const [subject, setSubject] = useState("");
  const [context, setContext] = useState("");
  const [recipient, setRecipient] = useState<EmailParams["recipient"]>("boss");
  const [tone, setTone] = useState<EmailParams["tone"]>("formal");
  const [emailType, setEmailType] = useState<EmailParams["emailType"]>("report");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !context.trim()) {
      alert("件名と背景説明を入力してください");
      return;
    }
    onSubmit({
      subject: subject.trim(),
      context: context.trim(),
      recipient,
      tone,
      emailType,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="件名"
        placeholder="例: プロジェクト進捗報告"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        disabled={isLoading}
      />

      <Textarea
        label="背景・状況説明"
        placeholder="メールを送信する理由や背景を説明してください"
        value={context}
        onChange={(e) => setContext(e.target.value)}
        disabled={isLoading}
      />

      <Select
        label="宛先の立場"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value as EmailParams["recipient"])}
        disabled={isLoading}
        options={[
          { value: "boss", label: "上司" },
          { value: "colleague", label: "同僚" },
          { value: "client", label: "取引先" },
          { value: "subordinate", label: "部下" },
        ]}
      />

      <Select
        label="メールの種類"
        value={emailType}
        onChange={(e) => setEmailType(e.target.value as EmailParams["emailType"])}
        disabled={isLoading}
        options={[
          { value: "report", label: "進捗報告" },
          { value: "request", label: "依頼・提案" },
          { value: "reply", label: "返信" },
          { value: "apology", label: "謝罪" },
        ]}
      />

      <Select
        label="トーン"
        value={tone}
        onChange={(e) => setTone(e.target.value as EmailParams["tone"])}
        disabled={isLoading}
        options={[
          { value: "formal", label: "フォーマル" },
          { value: "polite", label: "丁寧" },
          { value: "casual", label: "カジュアル" },
        ]}
      />

      <Button type="submit" size="lg" isLoading={isLoading} className="w-full">
        {isLoading ? "生成中..." : "メールを生成"}
      </Button>
    </form>
  );
};
