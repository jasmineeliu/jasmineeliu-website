"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export type CursorState = "default" | "image" | "rotated" | "text";

const DEFAULT_TEXT_SIZE = { width: 52, height: 20 };

export default function CustomCursor({
  eventType,
  children,
}: {
  eventType: CursorState;
  children: React.ReactNode;
}) {
  const [supportsHover, setSupportsHover] = useState(false);
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [textSize, setTextSize] = useState(DEFAULT_TEXT_SIZE);
  const [showText, setShowText] = useState(false);
  const measureRef = useRef<HTMLDivElement>(null);

  const isRotated = eventType === "rotated";
  const isText = eventType === "text";

  useLayoutEffect(() => {
    if (!isText || !measureRef.current) {
      setTextSize(DEFAULT_TEXT_SIZE);
      return;
    }

    const rect = measureRef.current.getBoundingClientRect();
    setTextSize({
      width: Math.max(DEFAULT_TEXT_SIZE.width, Math.ceil(rect.width)),
      height: Math.max(DEFAULT_TEXT_SIZE.height, Math.ceil(rect.height)),
    });
  }, [isText, children]);

  useEffect(() => {
    if (!isText) {
      setShowText(false);
      return;
    }

    setShowText(false);
    const timeoutId = setTimeout(() => setShowText(true), 200);
    return () => clearTimeout(timeoutId);
  }, [isText, children]);

  const contentSize = (() => {
    switch (eventType) {
      case "default":
      case "rotated":
        return { width: 16, height: 16 };
      case "image":
        return { width: 150, height: 110 };
      case "text":
        return textSize;
      default:
        return { width: 16, height: 16 };
    }
  })();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover)");
    setSupportsHover(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setSupportsHover(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!supportsHover) return;

    const handleMouseMove = (e: globalThis.MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [supportsHover]);

  if (!supportsHover) return null;

  return (
    <>
      {isText && (
        <div
          ref={measureRef}
          aria-hidden="true"
          className="pointer-events-none invisible fixed top-0 left-0 -z-10 flex min-h-[20px] min-w-[52px] max-w-[220px] items-center justify-center px-2 py-0.5 text-center"
        >
          {children}
        </div>
      )}

      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-9999"
        animate={{ x: position.x, y: position.y }}
        transition={{ x: { duration: 0 }, y: { duration: 0 } }}
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <motion.div
          className={`flex items-center justify-center gap-2 overflow-hidden bg-black text-white ${
            isText ? "text-center" : ""
          }`}
          animate={{
            width: contentSize.width,
            height: contentSize.height,
            rotate: isRotated ? 45 : 0,
          }}
          transition={{ duration: 0.2, ease: [0.215, 0.61, 0.355, 1] as const }}
        >
          {isText ? (
            showText && (
              <motion.div
                // initial={{ opacity: 0 }}
                // animate={{ opacity: 1 }}
                // transition={{ duration: 0.10 }}
                style={{ width: contentSize.width }}
                className="shrink-0 px-2 py-0.5"
              >
                {children}
              </motion.div>
            )
          ) : children ? (
            children
          ) : (
            <div className="h-[16px] w-[16px]" />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
