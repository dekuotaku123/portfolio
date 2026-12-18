// lib/useActiveSection.ts
"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/lib/data";

/** Returns the id of the section currently in the middle band of the viewport. */
export function useActiveSection() {
  const [active, setActive] = useState<string>(navItems[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    for (const { id } of navItems) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}
