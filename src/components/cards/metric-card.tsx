import { type ReactNode } from "react";
import clsx from "clsx";

type MetricCardProps = {
  label: string;
  value: string | number;
  subValue?: string | number;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
  className?: string;
};

export default function MetricCard({
  label,
  value,
  subValue,
  icon,
  trend = "neutral",
  className,
}: MetricCardProps) {
  const trendColors = {
    up: "text-green-600",
    down: "text-red-600",
    neutral: "text-gray-500",
  };

  const trendSymbols = {
    up: "▲",
    down: "▼",
    neutral: "•",
  };

  return (
    <div
      className={clsx(
        "border rounded-md p-4 bg-white flex flex-col gap-2",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">{label}</span>
        {icon && <div className="text-xl">{icon}</div>}
      </div>

      <div className="text-2xl font-semibold">{value}</div>

      {subValue && (
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <span className={trendColors[trend]}>
            {trendSymbols[trend]}
          </span>
          <span>{subValue}</span>
        </div>
      )}
    </div>
  );
}
