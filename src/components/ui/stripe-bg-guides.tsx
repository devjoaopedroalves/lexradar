"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

interface StripeBgGuidesProps {
  columnCount?: number;
  className?: string;
  glowColor?: string;
}

export function StripeBgGuides({
  columnCount = 6,
  className = "",
  glowColor = "rgba(10, 77, 60, 0.25)",
}: StripeBgGuidesProps) {
  const columns = useMemo(() => [...Array(columnCount)], [columnCount]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
      style={{ zIndex: 0 }}
    >
      <div className="mx-auto h-full w-full max-w-6xl px-6">
        <div
          className="grid h-full w-full"
          style={{
            gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
            gap: "2rem",
          }}
        >
          {columns.map((_, index) => (
            <div key={index} className="relative h-full">
              {/* Subtle architectural vertical line */}
              <div
                className="absolute inset-y-0 left-1/2 w-px overflow-hidden"
                style={{
                  backgroundImage:
                    "linear-gradient(to bottom, rgba(229, 229, 224, 0.6) 50%, transparent 50%)",
                  backgroundSize: "1px 12px",
                }}
              >
                {/* Slow, ambient highlight */}
                <motion.div
                  className="absolute w-full"
                  style={{
                    height: "180px",
                    background: `linear-gradient(to bottom, transparent, ${glowColor}, transparent)`,
                  }}
                  animate={{
                    top: ["-20%", "120%"],
                  }}
                  transition={{
                    duration: 18 + index * 4,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 2.5,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
