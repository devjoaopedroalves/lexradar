"use client";

import React, { ReactNode, useState, useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface DirectionTab {
  id: number;
  label: string;
  badge?: string;
  content?: ReactNode;
}

interface DirectionAwareTabsProps {
  tabs: DirectionTab[];
  activeTab: number;
  onSelect?: (id: number, direction: number) => void;
  onChange?: (id: number) => void;
  className?: string;
}

export function DirectionAwareTabs({
  tabs,
  activeTab,
  onSelect,
  onChange,
  className,
}: DirectionAwareTabsProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const instanceId = useId();

  const handleTabClick = (newTabId: number) => {
    if (newTabId !== activeTab && !isAnimating) {
      const newDirection = newTabId > activeTab ? 1 : -1;
      if (onSelect) onSelect(newTabId, newDirection);
      if (onChange) onChange(newTabId);
    }
  };

  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-[14px] border border-[#12151C]/12 bg-[#EAE6DC]/80 p-1 shadow-[inset_0_1px_2px_rgba(18,21,28,0.06)]",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabClick(tab.id)}
            className={cn(
              "relative flex items-center gap-2 rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none cursor-pointer",
              isActive
                ? "text-[#12151C]"
                : "text-[#4A505E] hover:text-[#12151C]"
            )}
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            {isActive && (
              <motion.span
                layoutId={`cult-direction-tab-pill-${instanceId}`}
                className="absolute inset-0 z-0 rounded-[10px] border border-[#12151C]/12 bg-[#FDFCF9] shadow-[0_1px_3px_rgba(18,21,28,0.08)]"
                transition={{ type: "spring", bounce: 0.16, duration: 0.38 }}
                onLayoutAnimationStart={() => setIsAnimating(true)}
                onLayoutAnimationComplete={() => setIsAnimating(false)}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
            {tab.badge && (
              <span
                className={cn(
                  "relative z-10 rounded px-1.5 py-0.5 font-mono text-[10px] font-medium transition-colors",
                  isActive
                    ? "bg-[#0D4A38]/12 text-[#0D4A38]"
                    : "bg-[#12151C]/[0.06] text-[#4A505E]"
                )}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
