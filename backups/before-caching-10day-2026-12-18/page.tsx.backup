import { existsSync } from "node:fs";
import { join } from "node:path";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { BackgroundMusic, type MusicTrack } from "@/components/background-music/BackgroundMusic";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { Beginning } from "./beginning";
import { TowerMeadow } from "./tower-meadow";
import { EnchantedGarden } from "./enchanted-garden";
import { TowerStoryScene } from "@/components/scene-05-tower-story/TowerStoryScene";
import { LoveLetterScene } from "@/components/scene-06-love-letter/LoveLetterScene";

const PLAYLIST_FILES = [
  {
    file: "Her_Yerde_Sen_-_Aşk_Kokusu___Rahatlatıcı_Dizi_Müziği(256k).mp3.mpeg",
    title: "Her Yerde Sen — Aşk Kokusu",
  },
  {
    file: "Those_Eyes__Instrumental_(256k).mp3.mpeg",
    title: "Those Eyes (Instrumental)",
  },
  {
    file: "Love_Story_by_Indila__Cello_Version__–_1_Hour_of_Romantic___Relaxing_Cello_Music(256k).mp3.mpeg",
    title: "Love Story — Cello Version",
  },
] as const;

function getPlaylistTracks(): MusicTrack[] {
  const found: MusicTrack[] = [];
  for (const { file, title } of PLAYLIST_FILES) {
    if (existsSync(join(process.cwd(), "public", file))) {
      found.push({ src: `/${encodeURIComponent(file)}`, title });
    } else if (existsSync(join(process.cwd(), "public", "audio", file))) {
      found.push({ src: `/audio/${encodeURIComponent(file)}`, title });
    }
  }
  if (
    found.length === 0 &&
    existsSync(join(process.cwd(), "public", "audio", "background-music.mp3"))
  ) {
    found.push({ src: "/audio/background-music.mp3", title: "Background Music" });
  }
  return found;
}

async function ProtectedStorybook() {
  await connection();
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    redirect("/unlock");
  }

  const playlistTracks = getPlaylistTracks();

  return (
    <>
      <BackgroundMusic tracks={playlistTracks} />
      <Beginning />
      <TowerMeadow />
      <EnchantedGarden />
      <TowerStoryScene />
      <LoveLetterScene />
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <ProtectedStorybook />
    </Suspense>
  );
}
