import { cacheLife, cacheTag } from "next/cache";
import { CinematicAutoScroll } from "@/components/auto-scroll/CinematicAutoScroll";
import { BackgroundMusic } from "@/components/background-music/BackgroundMusic";
import { Beginning } from "@/app/beginning";
import { TowerMeadow } from "@/app/tower-meadow";
import { EnchantedGarden } from "@/app/enchanted-garden";
import { TowerStoryScene } from "@/components/scene-05-tower-story/TowerStoryScene";
import { LoveLetterScene } from "@/components/scene-06-love-letter/LoveLetterScene";
import {
  TEN_DAY_REVALIDATE_SECONDS,
  getCachedPlaylistTracks,
} from "@/lib/cached-story";

const THIRTY_DAY_EXPIRE_SECONDS = 60 * 60 * 24 * 30;

/**
 * Cached storybook tree using Next.js 16 Cache Components with a 10-day
 * (864000s) revalidation interval. Must only be mounted behind the dynamic
 * server-side session gate in `src/app/page.tsx`.
 */
export async function CachedStorybookContent() {
  "use cache";
  cacheLife({
    stale: TEN_DAY_REVALIDATE_SECONDS,
    revalidate: TEN_DAY_REVALIDATE_SECONDS,
    expire: THIRTY_DAY_EXPIRE_SECONDS,
  });
  cacheTag("storybook-content");

  const playlistTracks = await getCachedPlaylistTracks();

  return (
    <>
      <BackgroundMusic tracks={playlistTracks} />
      <CinematicAutoScroll />
      <Beginning />
      <TowerMeadow />
      <EnchantedGarden />
      <TowerStoryScene />
      <LoveLetterScene />
    </>
  );
}
