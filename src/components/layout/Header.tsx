"use client";

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-gradient-to-b from-slate-900/80 to-slate-900/40 backdrop-blur-md px-6 py-4">
      <div className="flex items-center justify-between max-w-full">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            ✨
          </div>
          <h1 className="text-xl font-bold text-white hidden sm:block">
            AI Writing <span className="text-amber-400">Studio</span>
          </h1>
        </div>
        <div className="text-xs text-gray-400">
          Powered by Gemini 2.5 Flash
        </div>
      </div>
    </header>
  );
};
