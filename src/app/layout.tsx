import type { Metadata } from "next";
import { MagicWandCursor } from "@/components/magic-wand-cursor/MagicWandCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: "Private Storybook",
  description: "Private access required.",
  icons: { icon: "/north-star.svg" },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
      nosnippet: true,
      noimageindex: true,
    },
  },
  other: {
    robots: "noindex, nofollow, noarchive, nosnippet, noimageindex",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>
        <MagicWandCursor />
        {children}
      </body>
    </html>
  );
}
