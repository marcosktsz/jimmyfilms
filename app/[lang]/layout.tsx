import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Jimmy Films — Film & Brand Studio",
  description:
    "Independent video production and branding. Jimmy Films crafts cinematic stories and identities with a point of view.",
};

export const instant = false;

export function generateStaticParams() {
  return [{ lang: "it" }, { lang: "en" }];
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={lang} className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
