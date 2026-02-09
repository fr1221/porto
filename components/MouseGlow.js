"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export default function MouseGlow() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Softer spring config for more "premium" feel
  const springConfig = { damping: 40, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const updateMousePos = () => {
      document.documentElement.style.setProperty("--x", `${smoothX.get()}px`);
      document.documentElement.style.setProperty("--y", `${smoothY.get()}px`);
    };

    const unsubscribeX = smoothX.on("change", updateMousePos);
    const unsubscribeY = smoothY.on("change", updateMousePos);

    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [smoothX, smoothY]);

  return (
    <div className="glow-bg" />
  );
}
