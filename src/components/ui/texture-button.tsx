"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextureButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "chancery" | "secondary" | "minimal";
  size?: "sm" | "default" | "lg";
}

const outerStyles: Record<NonNullable<TextureButtonProps["variant"]>, string> = {
  primary:
    "border border-[#12151C]/20 bg-gradient-to-b from-[#2A303D] to-[#12151C] p-[1px] shadow-[0_2px_6px_rgba(18,21,28,0.18)]",
  chancery:
    "border border-[#062E22]/30 bg-gradient-to-b from-[#16654E] to-[#083A2B] p-[1px] shadow-[0_2px_8px_rgba(13,74,56,0.22)]",
  secondary:
    "border border-[#12151C]/15 bg-gradient-to-b from-white to-[#EAE6DC] p-[1px] shadow-[0_1px_3px_rgba(18,21,28,0.06)]",
  minimal:
    "border border-[#12151C]/12 bg-white/70 p-[1px] hover:bg-white",
};

const innerStyles: Record<NonNullable<TextureButtonProps["variant"]>, string> = {
  primary:
    "bg-gradient-to-b from-[#1E232E] to-[#12151C] text-[#F6F4EE] hover:from-[#262C3A] hover:to-[#161A24]",
  chancery:
    "bg-gradient-to-b from-[#115943] to-[#0B4332] text-[#F6F4EE] hover:from-[#15684F] hover:to-[#0D4A38]",
  secondary:
    "bg-gradient-to-b from-[#FDFCF9] to-[#F2EFE7] text-[#12151C] hover:from-white hover:to-[#F6F4EE]",
  minimal:
    "bg-gradient-to-b from-white to-[#F6F4EE] text-[#12151C] hover:bg-white",
};

const outerSize: Record<NonNullable<TextureButtonProps["size"]>, string> = {
  sm: "rounded-[8px]",
  default: "rounded-[11px]",
  lg: "rounded-[13px]",
};

const innerSize: Record<NonNullable<TextureButtonProps["size"]>, string> = {
  sm: "rounded-[7px] px-3.5 py-1.5 text-xs font-semibold gap-1.5",
  default: "rounded-[9px] px-4 py-2.5 text-xs sm:text-sm font-semibold gap-2",
  lg: "rounded-[11px] px-6 py-3 text-sm font-semibold gap-2.5",
};

export const TextureButton = React.forwardRef<
  HTMLButtonElement,
  TextureButtonProps
>(({ children, variant = "chancery", size = "default", className, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn(
        "group inline-flex items-center justify-center transition-transform duration-150 ease-out active:scale-[0.98] disabled:opacity-50 cursor-pointer",
        outerStyles[variant],
        outerSize[size],
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "flex h-full w-full items-center justify-center transition-colors duration-150 ease-out",
          innerStyles[variant],
          innerSize[size]
        )}
      >
        {children}
      </span>
    </button>
  );
});

TextureButton.displayName = "TextureButton";
