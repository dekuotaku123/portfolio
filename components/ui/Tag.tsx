// components/ui/Tag.tsx
import { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[11px] text-zinc-300">
      {children}
    </li>
  );
}
