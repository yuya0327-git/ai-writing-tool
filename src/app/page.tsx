"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

interface Feature {
  href: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

const features: Feature[] = [
  {
    href: "/blog",
    title: "ブログ記事生成",
    description: "テーマを入力するだけで、SEO対応のブログ記事を自動生成します。タイトル、見出し、本文まで完全に構成された記事が数秒で完成。",
    icon: "✍️",
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    href: "/email",
    title: "メール文章作成",
    description: "ビジネスメールを自動生成。相手に応じた適切な文章をすぐに作成できます。報告、依頼、返信、謝罪など各種メールに対応。",
    icon: "📧",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    href: "/summary",
    title: "記事要約",
    description: "長い記事やニュースを効率的に要約。重要な情報を素早く抽出でき、時間をかけずに内容を把握できます。",
    icon: "📌",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
];

const tips = [
  "より詳しい入力情報を提供するほど、より質の高い結果が得られます",
  "生成された内容は必ず確認・編集してから使用してください",
  "複数回試行して、最適な結果を選ぶこともできます",
];

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <div className="relative px-6 py-20 md:py-32">
        {/* Gradient Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-blue-500/5" />
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto max-w-5xl relative z-10">
          <div className={`transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="inline-block mb-4">
              <span className="text-sm font-medium text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                ✨ AI-Powered Writing Assistant
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              文章作成を
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                次のレベルへ
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl leading-relaxed font-serif">
              生成AIの力で、ブログ記事からメール、要約まで。あらゆる文章作成業務を効率化します。数秒で高品質なコンテンツが完成。
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/blog">
                <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-200 shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50">
                  今すぐ始める
                </button>
              </Link>
              <button className="px-8 py-4 bg-white/5 border border-white/20 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-200">
                詳細を見る
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto max-w-6xl px-6 py-20">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">3つの強力なツール</h2>
          <p className="text-lg text-gray-400">あらゆる文章作成ニーズに対応します</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, idx) => (
            <Link key={feature.href} href={feature.href}>
              <div
                className={`group h-full cursor-pointer transition-all duration-300 ${
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: isLoaded ? `${idx * 100}ms` : "0ms" }}
              >
                <div className="h-full relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 hover:border-white/20 hover:bg-gradient-to-br hover:from-white/10 hover:to-white/5 transition-all duration-300">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />

                  {/* Icon */}
                  <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-amber-400 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 mb-6 leading-relaxed text-base">
                    {feature.description}
                  </p>

                  {/* Link Arrow */}
                  <div className="inline-flex items-center gap-2 text-amber-400 font-medium group-hover:gap-3 transition-all duration-300">
                    <span>使ってみる</span>
                    <span className="text-xl">→</span>
                  </div>

                  {/* Bottom Accent Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="container mx-auto max-w-4xl px-6 py-20">
        <div className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-transparent to-orange-500/10 p-10 md:p-12">
          {/* Decorative Corner */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl" />

          <h3 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3 relative z-10">
            <span className="text-3xl">💡</span>
            最高の結果を得るコツ
          </h3>

          <ul className="space-y-4 relative z-10">
            {tips.map((tip, idx) => (
              <li key={idx} className="flex gap-4 items-start">
                <span className="text-amber-400 font-bold text-lg mt-1 min-w-fit">
                  {idx + 1}.
                </span>
                <span className="text-gray-300 text-base leading-relaxed">
                  {tip}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="container mx-auto max-w-6xl px-6 py-20 border-t border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "生成速度", value: "< 10秒" },
            { label: "成功率", value: "99.5%" },
            { label: "サポート言語", value: "日本語" },
            { label: "利用者", value: "チーム向け" },
          ].map((stat, idx) => (
            <div key={idx}>
              <div className="text-2xl md:text-3xl font-bold text-amber-400 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
