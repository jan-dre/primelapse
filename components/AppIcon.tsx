import type { CSSProperties } from "react";

export function AppIcon({
  size = 36,
  className = "",
  style,
}: {
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <img
      src="/primelapse-logo.png"
      alt="PrimeLapse"
      width={size}
      height={size}
      className={className}
      style={style}
    />
  );
}
