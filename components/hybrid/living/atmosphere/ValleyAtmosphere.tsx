import { useId, type CSSProperties } from "react";
import styles from "./ValleyAtmosphere.module.css";

type Props = {
  /** Matches the exact desktop (1536×1024) or mobile (780×600) source plate. */
  artwork?: "desktop" | "mobile";
  /** Normalized scroll progress, clamped to 0–1. The caller owns scroll sampling. */
  progress?: number;
  /** Set while the scene is offscreen, the page is hidden, or motion is paused. */
  paused?: boolean;
  preserveAspectRatio?: string;
  className?: string;
};

/** Transparent atmosphere overlay aligned to the approved landscape source. */
export default function ValleyAtmosphere({
  artwork = "desktop",
  progress = 0,
  paused = false,
  preserveAspectRatio = "none",
  className,
}: Props) {
  const mobile = artwork === "mobile";
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const id = useId().replaceAll(":", "");
  const farId = `${id}-valley-far`;
  const nearId = `${id}-valley-near`;
  const fogId = `${id}-fog-cloud`;
  // Two hand-traced basins from the native art. Both terminate before the
  // foreground/tree-side ridge so the flattened source remains the occluder.
  const far = mobile
    ? "M0 420 C54 405 97 411 135 427 C171 443 202 444 239 436 C278 428 310 438 337 453 L336 468 C303 454 275 449 238 457 C196 466 160 462 123 447 C84 431 48 429 0 447 Z"
    : "M430 748 C480 724 524 736 565 754 C606 772 646 780 690 766 C735 752 772 771 811 790 C854 811 902 812 953 792 C987 778 1018 777 1050 790 L1048 813 C1015 801 987 801 956 814 C900 836 851 836 802 814 C764 795 734 777 694 789 C646 804 603 797 558 778 C518 760 480 750 430 772 Z";
  const near = mobile
    ? "M0 478 C44 462 82 468 125 483 C166 498 202 503 243 494 C278 486 307 498 335 516 L334 534 C300 514 276 506 245 514 C200 524 161 519 119 503 C77 488 43 484 0 502 Z"
    : "M520 866 C568 842 612 850 654 872 C695 893 735 907 779 896 C825 884 862 899 898 920 C933 940 967 938 1000 921 L998 949 C962 966 926 967 888 947 C852 927 821 913 781 924 C733 937 690 924 644 900 C606 880 568 870 520 891 Z";

  return (
    <svg
      className={[styles.atmosphere, className].filter(Boolean).join(" ")}
      viewBox={mobile ? "0 0 780 600" : "0 0 1536 1024"}
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden="true"
      focusable="false"
      data-paused={paused ? "true" : "false"}
      style={{ "--progress": String(p) } as CSSProperties}
    >
      <defs>
        <radialGradient id={fogId} cx="50%" cy="50%" r="50%">
          <stop stopColor={mobile ? "#c5d1f2" : "#d8ddf4"} stopOpacity=".34" />
          <stop offset=".58" stopColor={mobile ? "#dce2fa" : "#e4e6f4"} stopOpacity=".22" />
          <stop offset="1" stopColor="#eef0fb" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-cloud-edge`} x="-12%" y="-70%" width="124%" height="240%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".008 .055" numOctaves="2" seed="4" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale={mobile ? "8" : "13"} xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <clipPath id={farId}><path d={far} /></clipPath>
        <clipPath id={nearId}><path d={near} /></clipPath>
      </defs>
      <g className={styles.far} clipPath={`url(#${farId})`} transform={`translate(0 ${p * (mobile ? 4 : 7)})`}>
        <ellipse cx={mobile ? "80" : "625"} cy={mobile ? "430" : "758"} rx={mobile ? "120" : "245"} ry={mobile ? "52" : "66"} fill={`url(#${fogId})`} filter={`url(#${id}-cloud-edge)`} />
        <ellipse cx={mobile ? "250" : "885"} cy={mobile ? "445" : "806"} rx={mobile ? "140" : "205"} ry={mobile ? "58" : "72"} fill={`url(#${fogId})`} filter={`url(#${id}-cloud-edge)`} />
      </g>
      <g className={styles.near} clipPath={`url(#${nearId})`} transform={`translate(0 ${p * (mobile ? 10 : 17)})`}>
        <ellipse cx={mobile ? "85" : "650"} cy={mobile ? "493" : "884"} rx={mobile ? "118" : "210"} ry={mobile ? "62" : "80"} fill={`url(#${fogId})`} filter={`url(#${id}-cloud-edge)`} />
        <ellipse cx={mobile ? "230" : "900"} cy={mobile ? "510" : "916"} rx={mobile ? "140" : "150"} ry={mobile ? "66" : "86"} fill={`url(#${fogId})`} filter={`url(#${id}-cloud-edge)`} />
      </g>
    </svg>
  );
}
