import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface RobotLogoProps extends HTMLAttributes<SVGSVGElement> {
  size?: number;
  variant?: "mark" | "wordmark";
}

export function RobotLogo({ size = 40, variant = "mark", className, ...props }: RobotLogoProps) {
  return (
    <svg
      width={variant === "wordmark" ? size * 3.7 : size}
      height={size}
      viewBox={variant === "wordmark" ? "0 0 370 100" : "0 0 100 100"}
      role="img"
      aria-label="BEMORA"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      {...props}
    >
      <defs>
        <linearGradient id="bmo-shell" x1="12" y1="8" x2="88" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#65F4D2" />
          <stop offset=".52" stopColor="#19C9B5" />
          <stop offset="1" stopColor="#087F88" />
        </linearGradient>
        <linearGradient id="bmo-side" x1="78" y1="20" x2="94" y2="78" gradientUnits="userSpaceOnUse">
          <stop stopColor="#087D85" />
          <stop offset="1" stopColor="#064D5C" />
        </linearGradient>
      </defs>
      <g transform={variant === "wordmark" ? "translate(0 0) scale(.94)" : undefined}>
        <path d="M23 16 31 6l7 11M68 16l7-10 6 13" fill="none" stroke="#FF796E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 27Q18 15 31 13h38q13 2 13 14v48q0 13-14 13H31Q18 88 18 75V27Z" fill="#061B2B" stroke="#071322" strokeWidth="5"/>
        <path d="M22 27Q22 18 32 17h34q11 0 11 11v44q0 11-11 11H32Q22 83 22 72V27Z" fill="url(#bmo-shell)" stroke="#082437" strokeWidth="3.5"/>
        <path d="M28 28q0-5 6-5h30q7 0 7 7v22H28V28Z" fill="#09243A"/>
        <path d="M39 35q4-6 8 0M56 35q4-6 8 0" stroke="#6DF6D4" strokeWidth="3.4" strokeLinecap="round"/>
        <path d="M43 43q7 7 14 0" fill="#FF796E"/>
        <path d="M31 60h12m-6-6v12" stroke="#F7F4E9" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="59" cy="58" r="3.7" fill="#FF796E"/>
        <circle cx="68" cy="66" r="3.7" fill="#FF796E"/>
        <path d="M82 28q7 3 7 10v31q0 10-8 13" fill="none" stroke="url(#bmo-side)" strokeWidth="7" strokeLinecap="round"/>
        <path d="M27 89h12l-2 7H25l2-7Zm35 0h12l3 7H64l-2-7Z" fill="#F4F2EA" stroke="#071322" strokeWidth="2"/>
        <path d="M8 43q-6 3-4 10l7 5M90 43q7 2 5 9l-5 6" fill="none" stroke="#071322" strokeWidth="5" strokeLinecap="round"/>
      </g>
      {variant === "wordmark" && (
        <g>
          <text x="105" y="65" fontFamily="Arial Black, Arial, sans-serif" fontSize="48" fontWeight="900" letterSpacing="2" fill="#F5F4ED" stroke="#061B2B" strokeWidth="5" paintOrder="stroke">BEMORA</text>
          <path d="M107 78h215" stroke="#19C9B5" strokeWidth="4" strokeLinecap="round"/>
          <path d="M325 78h20" stroke="#FF796E" strokeWidth="4" strokeLinecap="round"/>
        </g>
      )}
    </svg>
  );
}
