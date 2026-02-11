import { type ReactNode } from "react";
import clsx from "clsx";

type StatCardProps = {
  label: string;
  value: string | number;
  icon?: ReactNode;
  className?: string;
  variant?: "default" | "success" | "warning" | "danger" | "info";
};

export default function StatCard({
  label,
  value,
  icon,
  className,
  variant = "default",
}: StatCardProps) {
  const variants = {
    default: "bg-white border-gray-200",
    success: "bg-green-50 border-green-200",
    warning: "bg-yellow-50 border-yellow-200",
    danger: "bg-red-50 border-red-200",
    info: "bg-blue-50 border-blue-200",
  };

  return (
    <div
      className={clsx(
        "border rounded-md p-4 flex items-center gap-4",
        variants[variant],
        className
      )}
    >
      {icon && (
        <div className="text-2xl flex items-center justify-center">
          {icon}
        </div>
      )}

      <div className="flex flex-col">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="text-xl font-semibold">{value}</span>
      </div>
    </div>
  );
}
