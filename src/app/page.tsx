import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { CachedStorybookContent } from "@/components/cached-storybook/CachedStorybookContent";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";

async function ProtectedStorybook() {
  // Always enforce session verification dynamically per request — never cached.
  await connection();
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    redirect("/unlock");
  }

  // Once authenticated, serve the 10-day server-cached storybook RSC tree.
  return <CachedStorybookContent />;
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <ProtectedStorybook />
    </Suspense>
  );
}
