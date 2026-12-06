import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Beginning · Scene 01",
  description: "Somewhere, a beautiful story was waiting to begin.",
  icons: { icon: "/north-star.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
