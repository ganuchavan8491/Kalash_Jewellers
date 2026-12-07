import { useEffect, useRef, useState } from "react";
import "../../styles/cursor.css";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, label, .counter-card, .clickable, [data-cursor='hover']";

export function CursorEffect() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const canRun =
      media.matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setEnabled(canRun);
    if (!canRun) return undefined;

    document.body.classList.add("custom-cursor-enabled");

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let rafId;

    const setHoverState = (target) => {
      const isHovering = Boolean(target?.closest?.(INTERACTIVE_SELECTOR));
      if (ringRef.current) {
        ringRef.current.classList.toggle("cursor-ring--hover", isHovering);
      }
    };

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`;
        dotRef.current.style.top = `${mouseY}px`;
      }

      setHoverState(e.target);
      setVisible(true);
    };

    const press = () => {
      ringRef.current?.classList.add("cursor-ring--active");
      dotRef.current?.classList.add("cursor-dot--active");
    };

    const release = () => {
      ringRef.current?.classList.remove("cursor-ring--active");
      dotRef.current?.classList.remove("cursor-dot--active");
    };

    const leave = () => {
      setVisible(false);
      release();
      ringRef.current?.classList.remove("cursor-ring--hover");
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;

      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", press);
    window.addEventListener("mouseup", release);
    window.addEventListener("mouseleave", leave);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("custom-cursor-enabled");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", press);
      window.removeEventListener("mouseup", release);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={`cursor-ring ${visible ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={dotRef}
        className={`cursor-dot ${visible ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
