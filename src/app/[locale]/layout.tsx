import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SearchPanel from "@/components/search-panel";
import Providers from "./providers";
import { cn } from "@/lib/utils";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";

const notoSans = Noto_Sans({ display: "swap", preload: false });

export const metadata: Metadata = {
  title: "DHSJR検索",
  description:
    "本データベース（略称：DHSJR）は、平安・鎌倉期～現代までの文献資料に現われる漢字音・漢語音を、字音注記（仮名注、声点、反切、類音注、節博士等）に即して検索可能とするものです。",
};

export default async function RootLayout(
  props: {
    params: Promise<{ locale: string }>;
    children: React.ReactNode;
  }
) {
  const params = await props.params;

  const {
    children
  } = props;

  return (
    <html lang="ja">
      <body>
        <Providers locale={params.locale}>
          <div
            className={cn(
              "bg-base-200 text-base flex flex-col w-full items-center",
              notoSans.className,
            )}
          >
            <Header />
            <main className="container mx-auto min-h-screen">
              <SearchPanel />
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
        {/* Vercel serves the analytics script only on its own deployments;
            VERCEL is unset on Cloudflare Workers, so nothing loads there. */}
        {process.env.VERCEL && <Analytics />}
      </body>
      <GoogleAnalytics gaId="G-6LZ8NQH8RL" />
    </html>
  );
}
