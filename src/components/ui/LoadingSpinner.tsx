export const LoadingSpinner = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-100"></div>
      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-200"></div>
      <span className="text-sm text-gray-600 ml-2">生成中...</span>
    </div>
  );
};
