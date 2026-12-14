import * as React from "react";
import { cn } from "@/lib/utils";

const TextureCardStyled = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { children?: React.ReactNode }
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-[24px] border border-white/80 bg-gradient-to-b from-[#FAF8F3] to-[#F2EFE7] shadow-[0_2px_4px_rgba(18,21,28,0.04),0_12px_28px_-6px_rgba(18,21,28,0.07)]",
      className
    )}
    {...props}
  >
    {/* Nested concentric milled borders from Cult UI */}
    <div className="rounded-[23px] border border-[#12151C]/[0.08]">
      <div className="rounded-[22px] border border-white/70">
        <div className="rounded-[21px] border border-[#12151C]/[0.12]">
          <div className="w-full rounded-[20px] border border-white/60 bg-[#FDFCF9] text-[#12151C]">
            {children}
          </div>
        </div>
      </div>
    </div>
  </div>
));
TextureCardStyled.displayName = "TextureCardStyled";

const TextureCardDark = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { children?: React.ReactNode }
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-[24px] border border-white/[0.07] bg-gradient-to-b from-[#1A1F2C] to-[#12161F] shadow-[0_4px_12px_rgba(0,0,0,0.25),0_20px_40px_-12px_rgba(0,0,0,0.4)]",
      className
    )}
    {...props}
  >
    <div className="rounded-[23px] border border-black/60">
      <div className="rounded-[22px] border border-white/[0.06]">
        <div className="rounded-[21px] border border-black/80">
          <div className="w-full rounded-[20px] border border-white/[0.05] bg-[#151A24] text-[#F6F4EE]">
            {children}
          </div>
        </div>
      </div>
    </div>
  </div>
));
TextureCardDark.displayName = "TextureCardDark";

const TextureCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("px-6 pt-6 pb-4", className)}
    {...props}
  />
));
TextureCardHeader.displayName = "TextureCardHeader";

const TextureCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-lg leading-tight font-semibold text-[#12151C]",
      className
    )}
    {...props}
  />
));
TextureCardTitle.displayName = "TextureCardTitle";

const TextureCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-[#4A505E]", className)}
    {...props}
  />
));
TextureCardDescription.displayName = "TextureCardDescription";

const TextureCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("px-6 py-4", className)} {...props} />
));
TextureCardContent.displayName = "TextureCardContent";

const TextureCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center justify-between px-6 py-4 gap-2",
      className
    )}
    {...props}
  />
));
TextureCardFooter.displayName = "TextureCardFooter";

const TextureSeparator = () => {
  return (
    <div className="border border-t-[#12151C]/[0.06] border-b-white/80 border-l-transparent border-r-transparent" />
  );
};

export {
  TextureCardStyled,
  TextureCardDark,
  TextureCardHeader,
  TextureCardTitle,
  TextureCardDescription,
  TextureCardContent,
  TextureCardFooter,
  TextureSeparator,
};
