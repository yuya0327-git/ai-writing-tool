"use client";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Button } from "@/components/ui/Button";

interface SummaryOutputProps {
  output: string;
  isLoading: boolean;
  error: string | null;
  onCopy: () => void;
}

export const SummaryOutput: React.FC<SummaryOutputProps> = ({
  output,
  isLoading,
  error,
  onCopy,
}) => {
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700 font-medium">エラーが発生しました</p>
        <p className="text-red-600 text-sm mt-1">{error}</p>
      </div>
    );
  }

  if (!output && !isLoading) {
    return (
      <div className="text-center text-gray-500 py-12">
        <p>要約が生成されていません</p>
        <p className="text-sm mt-2">左のテキストエリアにテキストを貼り付けて要約してください</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">要約結果</h2>
        {output && !isLoading && (
          <Button variant="secondary" size="sm" onClick={onCopy}>
            コピー
          </Button>
        )}
      </div>

      {isLoading && <LoadingSpinner />}

      {output && (
        <div className="space-y-3 text-gray-700 whitespace-pre-wrap break-words max-h-96 overflow-y-auto">
          {output}
        </div>
      )}
    </div>
  );
};
