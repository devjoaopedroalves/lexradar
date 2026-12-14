"use client";

import React, { useState, type ReactNode } from "react";
import { Wifi, Scale } from "lucide-react";
import { cn } from "@/lib/utils";

export interface IPhoneProps {
  children?: ReactNode;
  frameColor?: "graphite" | "silver" | "gold";
  time?: string;
  batteryLevel?: number;
  className?: string;
  dynamicIslandTitle?: string;
  dynamicIslandSub?: string;
}

const FRAME_COLORS = {
  graphite: {
    border: "#27272a",
    outer: "#18181b",
    gradient: "linear-gradient(145deg, #3f3f46 0%, #27272a 50%, #18181b 100%)",
  },
  silver: {
    border: "#d4d4d8",
    outer: "#e4e4e7",
    gradient: "linear-gradient(145deg, #f4f4f5 0%, #e4e4e7 50%, #d4d4d8 100%)",
  },
  gold: {
    border: "#d97706",
    outer: "#92400e",
    gradient: "linear-gradient(145deg, #fde68a 0%, #d97706 50%, #78350f 100%)",
  },
};

export function IPhone17ProMax({
  children,
  frameColor = "graphite",
  time = "07:01",
  batteryLevel = 98,
  className,
  dynamicIslandTitle = "LexRadar • DJEN",
  dynamicIslandSub = "Nova Intimação TJSP",
}: IPhoneProps) {
  const [islandExpanded, setIslandExpanded] = useState(false);
  const color = FRAME_COLORS[frameColor];

  return (
    <div
      className={cn(
        "relative mx-auto w-[330px] sm:w-[360px] h-[660px] rounded-[52px] p-[10px] select-none transition-transform duration-300",
        className
      )}
      style={{
        background: color.gradient,
        boxShadow:
          "0 25px 60px -15px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.1) inset, 0 10px 20px -5px rgba(0, 0, 0, 0.2)",
      }}
    >
      {/* Outer Titanium Bezel */}
      <div className="w-full h-full rounded-[44px] bg-[#09090b] p-[3px] shadow-inner relative flex flex-col overflow-hidden border border-black/40">
        {/* Screen Content Wrapper */}
        <div className="w-full h-full rounded-[40px] overflow-hidden bg-[#efeae2] relative flex flex-col font-sans">
          {/* iOS Status Bar */}
          <div className="h-11 w-full pt-3 px-6 flex items-center justify-between text-black text-[13px] font-semibold tracking-tight z-30 select-none">
            <span className="font-mono text-xs">{time}</span>

            {/* Dynamic Island Pill */}
            <div
              onClick={() => setIslandExpanded(!islandExpanded)}
              className={cn(
                "absolute top-2.5 left-1/2 -translate-x-1/2 bg-black text-white rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center cursor-pointer shadow-lg shadow-black/30 overflow-hidden",
                islandExpanded
                  ? "w-64 h-11 px-3.5 justify-between"
                  : "w-28 h-7 px-2 justify-center gap-1.5"
              )}
            >
              {islandExpanded ? (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center">
                      <Scale className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[11px] font-bold text-white leading-tight">
                        {dynamicIslandTitle}
                      </span>
                      <span className="text-[9px] text-emerald-400 font-mono leading-tight">
                        {dynamicIslandSub}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-900/60 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                    07:01
                  </span>
                </>
              ) : (
                <>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-mono font-medium text-zinc-300">LexRadar</span>
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                </>
              )}
            </div>

            {/* Right Status Icons */}
            <div className="flex items-center gap-1.5 text-black">
              <span className="text-[10px] font-mono font-bold">5G</span>
              <Wifi className="w-3.5 h-3.5" />
              <div className="w-5 h-2.5 border border-black/80 rounded-sm p-0.5 flex items-center">
                <div
                  className="h-full bg-black rounded-2xs"
                  style={{ width: `${Math.min(100, batteryLevel)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Children Screen Body */}
          <div className="flex-1 overflow-hidden relative flex flex-col">
            {children}
          </div>

          {/* iOS Home Indicator */}
          <div className="h-4 w-full flex items-center justify-center pb-1">
            <div className="w-32 h-1 bg-black/40 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
