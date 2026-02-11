import { type ReactNode } from "react";

type BarChartProps = {
  title?: string;
  children?: ReactNode;
  height?: number;
};

export default function BarChart({
  title,
  children,
  height = 300,
}: BarChartProps) {
  return (
    <div className="w-full border rounded-md p-4 bg-white">
      {title && <div className="font-medium mb-3">{title}</div>}

      <div
        className="w-full"
        style={{ height }}
      >
        {children}
      </div>
    </div>
  );
}
