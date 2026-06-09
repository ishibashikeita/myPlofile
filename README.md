# Engineer Portfolio Site

Next.js（App Router）+ Tailwind CSS + Framer Motion で構築した、モダンな自己紹介サイトです。

## 技術スタック

- Next.js 16（App Router）
- Tailwind CSS 4
- Framer Motion
- lucide-react

## セットアップ

1. 依存関係インストール

```bash
npm install
```

2. 開発サーバー起動

```bash
npm run dev
```

3. ブラウザで確認

http://localhost:3000

## 画像の差し替え

以下のファイルを配置してください。

- public/images/profile1.jpg
- public/images/profile2.jpg
- public/images/profile3.jpg

## 主な編集ポイント

- プロフィールデータ: app/data/profile.ts
- セクション構成: app/sections/*
- 共通UI: app/components/*
- SEOメタ情報: app/layout.tsx

## ビルド

```bash
npm run build
```

## デプロイ（Vercel）

1. GitHub に push
2. Vercel でリポジトリ連携
3. 自動デプロイ
