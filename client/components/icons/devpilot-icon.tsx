
import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

type DevPilotIconProps = SVGProps<SVGSVGElement> & {
  variant?: "color" | "mono";
};

export function DevPilotIcon({
  className,
  variant = "color",
  ...props
}: DevPilotIconProps) {
  const mono = variant === "mono";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="16"
        fill={mono ? "currentColor" : "#2563EB"}
      />

      <path
        d="M20 18H36C44.837 18 52 25.163 52 34C52 42.837 44.837 50 36 50H20V18Z"
        stroke={mono ? "var(--background)" : "white"}
        strokeWidth="5"
        strokeLinejoin="round"
      />

      <path
        d="M20 18V50"
        stroke={mono ? "var(--background)" : "white"}
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        d="M28 34H39"
        stroke={mono ? "var(--background)" : "white"}
        strokeWidth="4"
        strokeLinecap="round"
      />

      <circle
        cx="44"
        cy="20"
        r="4"
        fill={mono ? "var(--background)" : "#FBBF24"}
      />
    </svg>
  );
}
