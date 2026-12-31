"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useOs } from "./os-provider";

const subscribePointer = (cb: () => void) => {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getPointerSnapshot = () => window.matchMedia("(pointer: fine)").matches;
const getPointerServer = () => false;

export function CustomCursor() {
  const { fxEnabled, reducedMotion } = useOs();
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const isPointerFine = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    getPointerServer
  );
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fxEnabled || reducedMotion || !isPointerFine) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (
        target &&
        target.closest("a, button, input, textarea, select, [role='button']")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      raf = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(raf);
    };
  }, [fxEnabled, reducedMotion, isPointerFine]);

  if (!fxEnabled || reducedMotion || !isPointerFine) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* Crosshair ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border transition-[width,height,margin,border-color] duration-150"
        style={{
          width: isHovering ? 42 : 28,
          height: isHovering ? 42 : 28,
          marginLeft: isHovering ? -21 : -14,
          marginTop: isHovering ? -21 : -14,
          borderColor: isHovering ? "rgba(0, 229, 195, 0.9)" : "rgba(0, 229, 195, 0.4)",
          backgroundColor: isHovering ? "rgba(0, 229, 195, 0.06)" : "transparent",
        }}
      />
      {/* Precision center dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-os-cyan shadow-[0_0_8px_#00e5c3]"
      />
    </div>
  );
}
