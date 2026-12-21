"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <span
        className={cn(
          "inline-flex items-center shrink-0",
          variant === "dark" && "bg-white rounded-lg px-3 py-1.5 shadow-sm",
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="Injaz Technology Limited"
          onError={() => setImgFailed(true)}
          className="h-9 sm:h-10 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 shrink-0 select-none",
        variant === "dark" && "bg-white rounded-lg px-3 py-1.5 shadow-sm",
        className
      )}
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-8 sm:h-9 sm:w-9 shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="8"
          fill="#061A40"
        />
        <path
          d="M9 22.5C11.5 16 14.5 13 18 13C21.5 13 24.5 16 27 22.5"
          stroke="#0F5CA8"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M12.5 24C14.3 19.5 16 17.5 18 17.5C20 17.5 21.7 19.5 23.5 24"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="18"
          y1="7.5"
          x2="18"
          y2="28.5"
          stroke="#D90416"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="18" cy="13" r="2.2" fill="#D90416" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-navy">
          INJAZ
        </span>
        <span className="text-[10px] font-bold tracking-[0.22em] text-steel uppercase mt-0.5">
          Technology
        </span>
      </span>
    </span>
  );
}
