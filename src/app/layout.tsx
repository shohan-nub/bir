import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { BackgroundMusic } from "@/components/background-music/BackgroundMusic";
import "./globals.css";

const backgroundMusicAvailable = existsSync(
  join(process.cwd(), "public", "audio", "background-music.mp3"),
);

export const metadata: Metadata = {
  title: "The Beginning · Scene 01",
  description: "Somewhere, a beautiful story was waiting to begin.",
  icons: { icon: "/north-star.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>
        <BackgroundMusic available={backgroundMusicAvailable} />
        {children}
      </body>
    </html>
  );
}
