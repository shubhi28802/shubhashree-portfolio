"use client";

import { useCallback, useEffect, useState } from "react";

import { PageIntro } from "@/components/home/page-intro";
import { HomeMotionProvider } from "@/components/home/home-motion";

/**
 * Homepage-only load sequence: intro veil, then unlock section choreography.
 */
export function HomeEntrance({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  const handleComplete = useCallback(() => setReady(true), []);

  useEffect(() => {
    const failsafe = window.setTimeout(() => setReady(true), 2400);
    return () => window.clearTimeout(failsafe);
  }, []);

  return (
    <HomeMotionProvider ready={ready}>
      <PageIntro onComplete={handleComplete} />
      {children}
    </HomeMotionProvider>
  );
}
