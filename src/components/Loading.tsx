"use client";

import { useEffect, useState } from "react";

interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
  onComplete?: () => void;
}

export default function Loading({
  isVisible,
  message = "Loading...",
  onComplete,
}: LoadingOverlayProps) {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    } else {
      // Delay unmounting to allow fade-out animation
      const timer = setTimeout(() => {
        setShouldRender(false);
        onComplete?.();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${
        isVisible
          ? "opacity-100 bg-popover backdrop-blur-sm"
          : "opacity-0 pointer-events-none"
      }`}
      style={{ animation: isVisible ? "fade-in 0.3s ease-out" : undefined }}
    >
      <div className="flex flex-col items-center space-y-6">
        {/* Fancy Loader */}
        <div className="relative">
          {/* Outer ring */}
          <div
            className="w-20 h-20 border-4 border-primary/20 rounded-full animate-ping pulse"
            style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
          />

          {/* Spinning ring */}
          <div
            className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-primary rounded-full animate-spin"
          />

          {/* Inner pulsing dot */}
          <div className="absolute animate-ping pulse inset-0 flex items-center justify-center">
            <div
              className="w-3 h-3 bg-primary rounded-full"
              style={{ animation: "pulse 1s ease-in-out infinite" }}
            />
          </div>

          {/* Additional spinning elements for complexity */}
          <div
            className="absolute inset-2 w-16 h-16 border-2 border-transparent border-r-accent/60 rounded-full animate-spin"
          />
        </div>

        {/* Loading Text */}
        <div className="text-center">
          <p className="text-lg font-bold text-popover-foreground font-sans tracking-wide">
            {message}
          </p>
          <div className="flex justify-center mt-2 space-x-1">
            <div
              className="w-2 h-2 bg-primary rounded-full"
              style={{ animation: "pulse 1.4s ease-in-out infinite" }}
            />
            <div
              className="w-2 h-2 bg-primary rounded-full"
              style={{ animation: "pulse 1.4s ease-in-out infinite 0.2s" }}
            />
            <div
              className="w-2 h-2 bg-primary rounded-full"
              style={{ animation: "pulse 1.4s ease-in-out infinite 0.4s" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
