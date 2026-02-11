import { type ReactNode } from "react";

type PieChartProps = {
  title?: string;
  children?: ReactNode;
  size?: number;
};

export default function PieChart({
  title,
  children,
  size = 260,
}: PieChartProps) {
  return (
    <div className="inline-flex flex-col border rounded-md p-4 bg-white">
      {title && <div className="font-medium mb-3">{title}</div>}

      <div
        className="flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        {children}
      </div>
    </div>
  );
}
