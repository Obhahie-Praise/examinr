import type { Metadata } from "next";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";

const googleSans = localFont({
  src: [
    {
      path: "../public/fonts/google_sans/GoogleSans-Regular.ttf",
      weight: "400",
    },
    {
      path: "../public/fonts/google_sans/GoogleSans-Medium.ttf",
      weight: "500",
    },
    {
      path: "../public/fonts/google_sans/GoogleSans-SemiBold.ttf",
      weight: "600",
    },
    {
      path: "../public/fonts/google_sans/GoogleSans-Bold.ttf",
      weight: "700",
    },
  ],
  variable: "--font-google-sans",
  display: "swap",
});

const googleSansCode = localFont({
  src: [
    {
      path: "../public/fonts/google_sans_code/GoogleSansCode-Regular.ttf",
      weight: "400",
    },
    {
      path: "../public/fonts/google_sans_code/GoogleSansCode-Bold.ttf",
      weight: "700",
    },
  ],
  variable: "--font-google-sans-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "examinr ai",
  description: "prepare for every exam completely for freee",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    siteName: "examinr",
    locale: "en_US",
    url: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans")}>
      <body
        className={`${googleSans.variable} ${googleSansCode.variable} bg-neutral-50 dark:bg-neutral-950 lowercase tracking-tight`}
      >
        <NextTopLoader
          color="#3b82f6"
          height={2}
          showSpinner={false}
          shadow="0 0 10px #3b82f6,0 0 5px #3b82f6"
        />
        {children}
      </body>
    </html>
  );
}
