"use client";

import { createContext, useContext } from "react";

const HomeMotionContext = createContext(false);

/** True once the homepage intro has finished (or been skipped). */
export function HomeMotionProvider({
  ready,
  children,
}: {
  ready: boolean;
  children: React.ReactNode;
}) {
  return (
    <HomeMotionContext.Provider value={ready}>
      {children}
    </HomeMotionContext.Provider>
  );
}

export function useHomeReady() {
  return useContext(HomeMotionContext);
}
