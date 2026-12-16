type CurveVariant =
  | "left-sweep"
  | "center-bulge"
  | "right-sweep"
  | "gentle-wave";

interface SectionCurveProps {
  /** Background color of the section this curve belongs to */
  fill: string;
  variant?: CurveVariant;
  className?: string;
}

const PATHS: Record<CurveVariant, string> = {
  // Sweeps up prominently toward the left side, flowing smoothly down to the right
  "left-sweep":
    "M0,96 C180,10 420,8 680,54 C940,100 1220,94 1440,34 L1440,120 L0,120 Z",
  // Smooth organic bulge rising in the center
  "center-bulge":
    "M0,88 C280,88 460,12 720,12 C980,12 1160,88 1440,88 L1440,120 L0,120 Z",
  // Sweeps up toward the right side for alternating rhythm
  "right-sweep":
    "M0,38 C240,98 540,96 840,46 C1100,4 1280,16 1440,66 L1440,120 L0,120 Z",
  // Soft balanced S-curve flow
  "gentle-wave":
    "M0,64 C320,112 640,16 960,52 C1180,76 1340,84 1440,48 L1440,120 L0,120 Z",
};

export function SectionCurve({
  fill,
  variant = "gentle-wave",
  className = "",
}: SectionCurveProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-12 right-0 left-0 h-12 overflow-hidden sm:-top-20 sm:h-20 lg:-top-24 lg:h-24 ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        <path d={PATHS[variant]} fill={fill} />
      </svg>
    </div>
  );
}
