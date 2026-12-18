// components/Providers.tsx
"use client";

import { MotionConfig } from "framer-motion";
import { ReactNode } from "react";

/** Client-side context shared by the whole page. Respects the OS "reduce motion" setting. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
