import Image from "next/image";

/**
 * Logo lockups, following the logo review & usage guide:
 * - compact (symbol + name) in the header, footers and tight spaces
 * - primary (stacked with descriptor) for large first-touch placements
 * - solid white on dark fields, full colour on light, solid black for one-ink print
 */
const FILES = {
  compact: { w: 1484, h: 190 },
  primary: { w: 1144, h: 607 },
  symbol: { w: 467, h: 379 },
} as const;

export function Logo({
  variant = "compact",
  tone = "color",
  height = 32,
  priority,
  className = "",
}: {
  variant?: keyof typeof FILES;
  tone?: "color" | "white" | "black" | "navy";
  height?: number;
  priority?: boolean;
  className?: string;
}) {
  const { w, h } = FILES[variant];
  const src = variant === "symbol" ? `/brand/symbol-${tone}.png` : `/brand/logo-${variant}-${tone === "navy" ? "color" : tone}.png`;
  // Whole-pixel box on both axes. With width "auto" the browser renders a fractional width
  // (e.g. 233.97px), which next/image reports as a modified size on every page load.
  const width = Math.round((w / h) * height);
  return (
    <Image
      src={src}
      alt="HR Pivot Works"
      width={width}
      height={height}
      loading={priority ? "eager" : undefined}
      className={className}
      style={{ height, width, maxWidth: "none" }}
    />
  );
}
