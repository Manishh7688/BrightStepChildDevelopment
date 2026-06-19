import React from "react";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img 
        src="/logo-white.png" 
        alt="Bright Steps Logo" 
        className="h-9 w-auto object-contain brightness-0 invert-[0.15] dark:invert dark:brightness-200"
      />
      <div>
        <div className="font-semibold text-xl tracking-[-0.5px] text-[var(--text)] leading-none">Bright Steps</div>
        <div className="text-[9px] text-[var(--text-light)] tracking-[0.5px] -mt-0.5 font-medium">CHILD DEVELOPMENT &amp; SPEECH THERAPY CENTRE</div>
      </div>
    </div>
  );
}
