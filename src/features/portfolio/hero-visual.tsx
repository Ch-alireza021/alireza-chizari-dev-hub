import { CodeXml } from "lucide-react";
import Image from "next/image";

export function HeroVisual({ name }: { name: string }) {
  return (
    <div className="hero-portrait" dir="ltr">
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="portrait-outline" clipPathUnits="objectBoundingBox">
            {/* Outline in the original 720 × 421 coordinate system. */}
            <path
              transform="scale(.001388889 .002375297)"
              d="M184 418 Q190 367 198 351 Q203 311 225 304 Q277 287 320 258 L333 244 Q331 230 340 221 Q325 200 321 175 Q313 177 312 161 L308 155 L303 123 Q304 115 314 123 L306 87 L302 58 L307 39 L312 25 L329 10 L349 0 H411 Q464 11 467 69 L463 117 Q477 104 472 132 L469 151 L464 164 Q461 171 455 170 L450 202 Q459 205 459 219 Q469 222 481 240 L496 255 Q549 280 610 306 Q634 311 642 370 Q653 383 658 418 Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="portrait-frame">
        <Image
          src="/alireza-hero.png"
          alt={name}
          fill
          unoptimized
          fetchPriority="high"
        />
        <Image
          className="portrait-crown"
          src="/alireza-studio.png"
          alt=""
          width={1254}
          height={1254}
          fetchPriority="high"
        />
      </div>
      <span className="hero-code" aria-hidden="true">
        <CodeXml />
      </span>
    </div>
  );
}
