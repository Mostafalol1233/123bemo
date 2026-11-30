import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface RobotLogoProps extends HTMLAttributes<SVGSVGElement> {
  size?: number;
  className?: string;
}

export function RobotLogo({ size = 40, className, ...props }: RobotLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 280"
      role="img"
      aria-label="BMO mascot"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("bmo-mascot", className)}
      {...props}
    >
      <defs>
        <linearGradient id="bmo-shell" x1="25" y1="18" x2="211" y2="252" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9AF5D7" />
          <stop offset=".42" stopColor="#43CDB8" />
          <stop offset="1" stopColor="#168F91" />
        </linearGradient>
        <linearGradient id="bmo-side" x1="190" y1="48" x2="224" y2="224" gradientUnits="userSpaceOnUse">
          <stop stopColor="#55DCC6" />
          <stop offset="1" stopColor="#126D78" />
        </linearGradient>
        <linearGradient id="bmo-screen" x1="48" y1="54" x2="181" y2="192" gradientUnits="userSpaceOnUse">
          <stop stopColor="#173D48" />
          <stop offset="1" stopColor="#071D29" />
        </linearGradient>
        <linearGradient id="bmo-gloss" x1="40" y1="25" x2="145" y2="118" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" stopOpacity=".42" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter id="bmo-shadow" x="2" y="2" width="240" height="280" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <ellipse cx="122" cy="257" rx="77" ry="13" fill="#07151B" opacity=".42" filter="url(#bmo-shadow)" />
      <path d="M54 220 47 253Q45 263 57 265H91Q101 264 99 254L96 222Z" fill="#168E8A" />
      <path d="M145 222 143 254Q142 265 154 265H188Q198 263 194 252L184 218Z" fill="#117A82" />
      <path d="M34 42Q34 22 55 20L179 20Q201 20 204 43L218 202Q220 224 198 231L57 241Q35 243 31 221L20 65Q18 47 34 42Z" fill="url(#bmo-side)" />
      <path d="M34 42Q34 22 55 20L179 20Q199 20 202 42L214 197Q216 218 195 224L55 234Q35 236 32 215L20 65Q18 47 34 42Z" fill="url(#bmo-shell)" stroke="#B6FFE9" strokeOpacity=".65" strokeWidth="3" />
      <path d="M39 40Q40 29 55 28L177 28Q190 28 193 42L199 87Q119 64 31 91Z" fill="url(#bmo-gloss)" />
      <path d="M48 55Q48 47 58 46L169 46Q180 46 181 57L190 178Q191 188 180 190L58 199Q47 200 46 188Z" fill="#0B2732" stroke="#C1F9E8" strokeOpacity=".55" strokeWidth="5" />
      <path d="M55 61Q56 54 65 54L166 54Q173 54 175 63L179 83Q113 68 51 89Z" fill="url(#bmo-screen)" opacity=".95" />
      <path d="M79 111Q87 99 98 110" stroke="#A6F4D9" strokeWidth="7" strokeLinecap="round" />
      <path d="M137 110Q148 99 157 111" stroke="#A6F4D9" strokeWidth="7" strokeLinecap="round" />
      <path d="M91 145Q117 166 146 143" stroke="#FF9AAA" strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx="72" cy="153" r="5" fill="#FF9AAA" opacity=".8" />
      <circle cx="166" cy="151" r="5" fill="#FF9AAA" opacity=".8" />
      <rect x="63" y="207" width="33" height="9" rx="4.5" fill="#0E6470" opacity=".7" />
      <circle cx="121" cy="211" r="7" fill="#F8D77A" stroke="#0B626B" strokeWidth="3" />
      <rect x="148" y="202" width="28" height="8" rx="4" fill="#0E6470" opacity=".7" />
      <path d="M24 92 10 100Q5 104 9 111L19 126 31 121Z" fill="#44BDAE" />
      <path d="M211 103 226 108Q232 111 229 118L220 135 208 129Z" fill="#147E86" />
      <path d="M66 263H91M153 263H181" stroke="#0A5966" strokeWidth="7" strokeLinecap="round" />
      <path d="M29 57Q26 45 38 39" stroke="white" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
