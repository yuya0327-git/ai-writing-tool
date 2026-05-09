"use client";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Button } from "@/components/ui/Button";
import Markdown from "react-markdown";

interface BlogOutputProps {
  output: string;
  isLoading: boolean;
  error: string | null;
  onCopy: () => void;
}

export const BlogOutput: React.FC<BlogOutputProps> = ({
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
        <p>記事が生成されていません</p>
        <p className="text-sm mt-2">左のフォームからテーマを入力して生成してください</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">生成結果</h2>
        {output && !isLoading && (
          <Button variant="secondary" size="sm" onClick={onCopy}>
            コピー
          </Button>
        )}
      </div>

      {isLoading && <LoadingSpinner />}

      {output && (
        <div className="prose prose-sm max-w-none">
          <Markdown
            components={{
              h1: ({ node, ...props }) => <h1 className="text-2xl font-bold mt-4 mb-2" {...props} />,
              h2: ({ node, ...props }) => <h2 className="text-xl font-bold mt-3 mb-2" {...props} />,
              h3: ({ node, ...props }) => <h3 className="text-lg font-bold mt-2 mb-1" {...props} />,
              p: ({ node, ...props }) => <p className="mb-3 leading-relaxed" {...props} />,
              ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-3" {...props} />,
              ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-3" {...props} />,
              li: ({ node, ...props }) => <li className="mb-1" {...props} />,
              code: ({ ...props }) => {
                const children = props.children as string;
                const isMultiline = children?.includes('\n');
                return isMultiline ? (
                  <code className="block bg-gray-100 p-2 rounded mb-3 overflow-x-auto" {...props} />
                ) : (
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm" {...props} />
                );
              },
              pre: ({ ...props }) => <pre className="bg-gray-100 rounded mb-3 overflow-x-auto" {...props} />,
            }}
          >
            {output}
          </Markdown>
        </div>
      )}
    </div>
  );
};
