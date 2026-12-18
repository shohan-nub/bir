import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import type { MusicTrack } from "@/components/background-music/BackgroundMusic";

export const TEN_DAY_REVALIDATE_SECONDS = 60 * 60 * 24 * 10; // 864000 seconds
const THIRTY_DAY_EXPIRE_SECONDS = 60 * 60 * 24 * 30; // 2592000 seconds

const TEN_DAY_CACHE_PROFILE = {
  stale: TEN_DAY_REVALIDATE_SECONDS,
  revalidate: TEN_DAY_REVALIDATE_SECONDS,
  expire: THIRTY_DAY_EXPIRE_SECONDS,
} as const;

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

/**
 * Resolves the active background-music playlist from disk and caches the
 * result on the server with a 10-day (864000s) background revalidation window.
 */
export async function getCachedPlaylistTracks(): Promise<MusicTrack[]> {
  "use cache";
  cacheLife(TEN_DAY_CACHE_PROFILE);
  cacheTag("playlist-tracks");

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

/**
 * Reads the Love Letter markdown from disk and caches the server-side file read
 * for 10 days (864000s). Callers MUST verify the user's session cookie BEFORE
 * invoking this helper so unauthenticated visitors can never access it.
 */
export async function getCachedLoveLetter(): Promise<string | null> {
  "use cache";
  cacheLife(TEN_DAY_CACHE_PROFILE);
  cacheTag("love-letter");

  try {
    const filePath = join(process.cwd(), "public", "Khadijah_Birthday_Letter.md");
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}
