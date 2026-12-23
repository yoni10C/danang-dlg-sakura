import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://danangdlgsakura.com"),

  title: {
    absolute:
      "ダナン DLG サクラ公式サイト | マッサージ・料金・LINE予約",
  },

  description:
    "ベトナム・ダナンのDLGサクラ公式サイト。A～Fコースの料金、営業時間、店内写真、アクセス、送迎サービスをご案内します。LINE予約・お問い合わせ：danangking。",

  keywords: [
    "ダナン サクラ",
    "ダナン DLG サクラ",
    "ダナン サクラ マッサージ",
    "ダナン サクラ 公式サイト",
    "ダナン サクラ 料金",
    "ダナン サクラ 予約",
    "ダナン マッサージ",
    "ダナン 韓国式マッサージ",
    "ダナン マッサージ 料金",
    "ダナン マッサージ 予約",
    "ダナン LINE予約",
    "DLG SAKURA",
    "Danang Sakura",
  ],

  alternates: {
    canonical: "https://danangdlgsakura.com/ja",
    languages: {
      ko: "https://danangdlgsakura.com",
      "zh-CN": "https://danangdlgsakura.com/zh",
      ja: "https://danangdlgsakura.com/ja",
      "x-default": "https://danangdlgsakura.com",
    },
  },

  icons: {
    icon: "https://danangdlgsakura.com/favicon.png",
    shortcut: "https://danangdlgsakura.com/favicon.png",
  },

  openGraph: {
    title:
      "ダナン DLG サクラ公式サイト | マッサージ・料金・LINE予約",
    description:
      "ダナンDLGサクラのA～Fコース料金、営業時間、店内写真、送迎サービス、LINE予約情報をご確認いただけます。",
    url: "https://danangdlgsakura.com/ja",
    siteName: "ダナン DLG サクラ",
    locale: "ja_JP",
    alternateLocale: ["ko_KR", "zh_CN"],
    type: "website",
    images: [
      {
        url: "/sakura-interior-1.jpg",
        alt: "ダナン DLG サクラ 店内写真",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ダナン DLG サクラ公式サイト",
    description:
      "コース料金、営業時間、アクセス、送迎サービス、LINE予約情報をご案内します。",
    images: ["/sakura-interior-1.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function JapaneseLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div lang="ja">{children}</div>;
}