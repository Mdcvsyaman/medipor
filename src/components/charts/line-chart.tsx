import { type ReactNode } from "react";

type LineChartProps = {
  title?: string;
  children?: ReactNode; 
  height?: number;
};

export default function LineChart({
  title,
  children,
  height = 300,
}: LineChartProps) {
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
