"use client";
import { useEffect, useState } from "react";
import MousePosContext from "./MousePosContext";

export default function MousePosProvider({ children }: { children: React.ReactNode }) {
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return <MousePosContext.Provider value={mousePos}>{children}</MousePosContext.Provider>;
}
