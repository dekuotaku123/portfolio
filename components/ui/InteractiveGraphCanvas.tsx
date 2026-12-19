// components/ui/InteractiveGraphCanvas.tsx
"use client";

import { useEffect, useRef } from "react";

type GraphNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
};

const COLORS = ["#f59e0b", "#2dd4bf"];
const LINK_DISTANCE = 150;
const MOUSE_RADIUS = 180;
const EDGE_PADDING = 30;

/** Full-screen background of drifting, connected nodes that move away from the cursor. */
export function InteractiveGraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -1000, y: -1000 };
    let width = 0;
    let height = 0;
    let frameId = 0;

    // Size the backing store for the device pixel ratio so lines stay crisp on HiDPI screens.
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Fewer nodes on small screens: the edge check is O(n²).
    const count = width < 768 ? 36 : 72;
    const nodes: GraphNode[] = Array.from({ length: count }, () => ({
      x: EDGE_PADDING + Math.random() * (width - EDGE_PADDING * 2),
      y: EDGE_PADDING + Math.random() * (height - EDGE_PADDING * 2),
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() > 0.75 ? 4 : 2.5,
      color: COLORS[Math.random() > 0.5 ? 0 : 1],
    }));

    const step = () => {
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < EDGE_PADDING || node.x > width - EDGE_PADDING) node.vx *= -1;
        if (node.y < EDGE_PADDING || node.y > height - EDGE_PADDING) node.vy *= -1;
        node.x = Math.min(Math.max(node.x, 0), width);
        node.y = Math.min(Math.max(node.y, 0), height);

        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - distance) / MOUSE_RADIUS;
          node.x -= (dx / distance) * force * 5;
          node.y -= (dy / distance) * force * 5;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / LINK_DISTANCE) * 0.15})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 8;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      step();
      draw();
      frameId = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frameId);
      if (reduceMotion) draw();
      else frameId = requestAnimationFrame(loop);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    const onResize = () => {
      resize();
      if (reduceMotion) draw();
    };
    // Stop animating while the tab is hidden to save battery.
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(frameId) : start());

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-40 md:opacity-100"
    />
  );
}
