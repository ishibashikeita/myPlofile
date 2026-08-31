export const profile = {
  name: "石橋 慶太",
  role: "Frontend Engineer / Product Developer",
  shortIntro:
    "@2525-engineer",
  description: [
    "Webフロントエンドエンジニアとして、自社サービスの新規事業開発に携わっています。React・TypeScript・Viteを中心に、設計・開発・テスト・リリースまで一貫して経験してきました。",
    "機能を実装するだけでなく、ユーザーにとって使いやすいサービスを意識しながら、品質改善や開発効率の向上にも取り組んでいます。",
    "個人開発にも継続的に取り組んでおり、Web・アプリ開発を通じて新しい技術を試しながら、実際にサービスとして形にすることを大切にしています。",
  ],
  badge: "Webエンジニア / 実務経験2年",
  years: 2,
  specialty: [
    "React / Vite フロントエンド",
    "Flutterモバイルアプリ開発",
    "品質改善（E2Eテスト・脆弱性対策）",
  ],
  strengths: [
    "フロントエンドからバックエンド・インフラまで横断的に対応可能",
    "アジャイル開発（スクラム）における実践経験",
    "新規事業の立ち上げ〜リリースまでの実務経験",
    "品質改善（E2Eテスト導入・脆弱性自動検知）への高い意識",
  ],
  achievements: [
    "App Storeに個人開発アプリを3本リリース",
    "自社新規サービスを納期通りに正式リリース",
    "Playwright導入と脆弱性自動検知導入で品質向上に貢献",
    "2026年よりYamadaUIメンテナとして活動",
  ],
  links: {
    github: "https://github.com/2525-engineer",
    x: "https://x.com/2525_engineer",
    email: "mailto:@example.com",
  },
};

export const skills = {
  languages: ["TypeScript", "Dart", "Node.js", "PHP", "Python", "Java"],
  frameworks: ["React", "Vite", "Flutter", "Tailwind CSS"],
  tools: ["Firebase", "GCP", "Git", "Playwright", "スクラム"],
};

export const experiences = [
  {
    period: "2025.04 - 現在",
    title: "株式会社Jストリーム 技術開発部",
    link: "https://www.stream.co.jp/",
    role: "フロントエンドエンジニア",
    description:
      "自社サービス開発を担当。React / Viteで新規事業の立ち上げに参画し、設計〜開発〜リリースを一貫して担当。2年目にはPlaywright導入と脆弱性自動検知導入を推進し、品質・保守性向上に寄与。",
    stack: ["React", "Vite", "TypeScript", "Playwright", "アジャイル開発"],
  },
  {
    period: "2024 - 2025",
    title: "株式会社ハナウタ（モバイルアプリ開発）",
    link: "https://hnut.co.jp/",
    role: "アプリケーションエンジニア",
    description:
      "教育事業部として学生向け勉強アプリの開発に従事。初めての実務としてチーム開発を経験。Flutter（Dart）を用いたiOS / Androidアプリ開発で、フロントエンド・バックエンド双方を実装。",
    stack: ["Flutter", "Dart", "Firebase", "GCP", "Git", "スクラム"],
  },
  {
    period: "学生時代",
    title: "HAL東京（4年制）高度情報学科 卒業",
    link: "https://www.hal.ac.jp/tokyo",
    role: "情報工学学習",
    description:
      "Web制作、ネットワーク、IoT、要件定義などを学習。PHP / Python / Javaの基礎を習得し、在学中に基本情報技術者試験に合格。",
    stack: ["Web制作", "ネットワーク", "IoT", "PHP", "Python", "Java"],
  },
];

export const projects = [
  {
    name: "個人開発アプリ（App Store）",
    summary:
      "企画・開発・公開まで個人で担当し、App Storeに3本リリース。ユーザー体験と継続改善を重視して運用。",
    tech: ["Flutter", "Dart", "Firebase"],
    github: "https://apps.apple.com/jp/developer/keita-ishibashi/id1727062868",
  },
  {
    name: "自社新規サービス開発",
    summary:
      "株式会社Jストリームでの新規事業。設計〜開発〜リリースまで担当し、正式リリースを実現。",
    tech: ["React", "Vite", "TypeScript", "Playwright"],
    github: "https://www.stream.co.jp/service/presentation-cloud/?utm_source=google&utm_medium=cpc&utm_campaign=&utm_content=203424572788&utm_term=e%E3%83%A9%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%20%E3%82%B3%E3%83%B3%E3%83%86%E3%83%B3%E3%83%84%E4%BD%9C%E6%88%90&gad_source=1&gad_campaignid=23706363978&gbraid=0AAAAADn9vqzTpl9L99zh8Y0vMPTE9l9hD&gclid=CjwKCAjw5s_QBhAdEiwADD_gBseDRiwf9lmH_NZAIbAvzvQc99KUiZVd016ad6B-fguDhglTjrk5FhoCJlQQAvD_BwE",
  },
  {
    name: "Yamada UI",
    summary:
      "YamadaUIのコントリビュータとして、ライブラリの改善や品質向上に寄与。OSS活動を通じて継続的にプロダクト価値を高めています。",
    tech: [ "OSS", "TypeScript", "フロントエンド"],
    github: "https://yamada-ui.com/ja",
  },
];

export const galleryImages = [
  {
    src: "/images/profile1.jpg",
    alt: "プロフィール写真 1",
  },
  {
    src: "/images/profile2.jpg",
    alt: "プロフィール写真 2",
  },
  {
    src: "/images/profile3.jpg",
    alt: "プロフィール写真 3",
  },
];
