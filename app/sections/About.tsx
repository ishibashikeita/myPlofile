"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-[calc(100svh-4rem)] overflow-hidden bg-[#0d100e] px-5 py-10 text-[#f2f3ec] sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-5xl divide-y divide-white/15">
        <article className="grid gap-3 py-8 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:py-10">
          <p className="font-mono text-sm text-[#a9ada3]">2025年4月〜現在</p>
          <div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="text-xl font-medium">株式会社Jストリーム</h2>
              <span className="text-sm text-[#a9ada3]">正社員</span>
            </div>
            <p className="mt-2 text-sm text-[#c7d878]">技術開発部 / フロントエンドエンジニア</p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#c9cbc2] sm:text-base">
              自社サービスの新規事業開発を担当。React / Next.js / TypeScriptによるWebアプリケーション開発を中心に、設計、実装、テスト、リリース、運用改善まで携わっています。PlaywrightによるE2Eテストの導入、脆弱性の自動検知、GitLab CI/CDの運用も担当しています。
            </p>
            <p className="mt-4 text-xs leading-6 text-[#a9ada3]">
              研修期間：2025年4月〜6月（Web制作、ネットワーク、動画制作・編集など）
            </p>
          </div>
        </article>

        <article className="grid gap-3 py-8 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:py-10">
          <p className="font-mono text-sm text-[#a9ada3]">2024年5月〜2025年12月</p>
          <div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="text-xl font-medium">株式会社ハナウタ</h2>
              <span className="text-sm text-[#a9ada3]">アルバイト</span>
            </div>
            <p className="mt-2 text-sm text-[#c7d878]">教育事業部 / アプリケーションエンジニア</p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#c9cbc2] sm:text-base">
              学生向け学習アプリの開発を担当。Flutter / DartでのiOS・Androidアプリ開発に加え、Firebaseを用いたバックエンド、Swift / Kotlinによるネイティブ機能、Adjustを用いた計測機能の実装に携わりました。
            </p>
          </div>
        </article>
      </div>
    </motion.section>
  );
}
