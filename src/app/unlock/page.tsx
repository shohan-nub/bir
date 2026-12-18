import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { PasswordGate } from "@/components/password-gate/PasswordGate";
import { isSitePasswordConfigured, sanitizeNextPath } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Enter Password · Private Storybook",
  description: "Private access required.",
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
};

type UnlockPageProps = {
  searchParams: Promise<{ next?: string | string[] }>;
};

async function UnlockView({ searchParams }: UnlockPageProps) {
  await connection();
  const params = await searchParams;
  const rawNext = Array.isArray(params.next) ? params.next[0] : params.next;
  const nextPath = sanitizeNextPath(rawNext);
  const configured = isSitePasswordConfigured();

  return <PasswordGate configured={configured} nextPath={nextPath} />;
}

export default function UnlockPage(props: UnlockPageProps) {
  return (
    <Suspense fallback={null}>
      <UnlockView {...props} />
    </Suspense>
  );
}
