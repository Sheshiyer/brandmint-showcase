"use client";

import { cn } from "@/lib/utils";

type StatusType = "active" | "idle" | "processing" | "error";
type SizeVariant = "sm" | "md" | "lg";

interface StatusBadgeProps {
  status: StatusType;
  size?: SizeVariant;
  className?: string;
}

interface StatusConfig {
  color: string;
  pulse: boolean;
  label: string;
}

const STATUS_CONFIG: Record<StatusType, StatusConfig> = {
  active: {
    color: "#00cc33",
    pulse: true,
    label: "active",
  },
  idle: {
    color: "#666666",
    pulse: false,
    label: "idle",
  },
  processing: {
    color: "#ffaa00",
    pulse: true,
    label: "processing",
  },
  error: {
    color: "#ff4444",
    pulse: false,
    label: "error",
  },
};

const SIZE_CONFIG: Record<SizeVariant, { dot: string; text: string; gap: string }> = {
  sm: {
    dot: "w-1.5 h-1.5",
    text: "text-[10px]",
    gap: "gap-1.5",
  },
  md: {
    dot: "w-2 h-2",
    text: "text-xs",
    gap: "gap-2",
  },
  lg: {
    dot: "w-2.5 h-2.5",
    text: "text-sm",
    gap: "gap-2.5",
  },
};

export function StatusBadge({ status, size = "md", className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const sizeConfig = SIZE_CONFIG[size];

  return (
    <div
      className={cn(
        "inline-flex items-center",
        sizeConfig.gap,
        className
      )}
    >
      {/* Status dot with optional pulse */}
      <span className="relative flex">
        <span
          className={cn(
            "inline-flex rounded-full",
            sizeConfig.dot
          )}
          style={{ backgroundColor: config.color }}
        />
        {config.pulse && (
          <span
            className={cn(
              "absolute inline-flex rounded-full animate-ping opacity-75",
              sizeConfig.dot
            )}
            style={{ backgroundColor: config.color }}
          />
        )}
      </span>

      {/* Status label */}
      <span
        className={cn(
          "font-mono uppercase tracking-wider text-white/90",
          sizeConfig.text
        )}
      >
        {config.label}
      </span>
    </div>
  );
}

export default StatusBadge;
