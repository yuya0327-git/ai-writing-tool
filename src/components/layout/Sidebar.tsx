"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { href: "/", label: "ダッシュボード", icon: "✨" },
  { href: "/blog", label: "ブログ記事生成", icon: "✍️" },
  { href: "/email", label: "メール文章作成", icon: "📧" },
  { href: "/summary", label: "記事要約", icon: "📌" },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-950 to-slate-900 text-white h-screen flex flex-col border-r border-white/10">
      {/* Brand */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center font-bold">
            A
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400">AI Studio</p>
            <p className="text-xs text-gray-500">Writing Tools</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-amber-500/20 to-orange-500/10 border border-amber-500/30 text-amber-400"
                  : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-6 border-t border-white/10">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-400 mb-2">Powered by</p>
          <p className="text-xs font-semibold text-amber-400">Gemini 2.5 Flash</p>
        </div>
        <p className="text-xs text-gray-500 mt-4 text-center">
          © 2026 AI Writing Studio
        </p>
      </div>
    </aside>
  );
};
