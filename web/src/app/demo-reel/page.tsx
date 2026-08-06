"use client";

import { HeroDemo } from "@/components/HeroDemo";

/** Full-bleed reel page for optional screen recording export */
export default function DemoReelPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-950 p-8">
      <div className="w-full max-w-3xl">
        <HeroDemo />
      </div>
    </div>
  );
}
