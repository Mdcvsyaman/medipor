import { type ReactNode } from "react";
import clsx from "clsx";

type AlertProps = {
  title?: string;
  description?: ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info";
  className?: string;
};

export default function Alert({
  title,
  description,
  variant = "default",
  className,
}: AlertProps) {
  const variants = {
    default: "bg-gray-100 text-gray-800 border-gray-300",
    success: "bg-green-100 text-green-800 border-green-300",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-300",
    danger: "bg-red-100 text-red-800 border-red-300",
    info: "bg-blue-100 text-blue-800 border-blue-300",
  };

  return (
    <div
      className={clsx(
        "w-full rounded-md border px-4 py-3",
        variants[variant],
        className
      )}
    >
      {title && <div className="font-semibold mb-1">{title}</div>}
      {description && <div className="text-sm">{description}</div>}
    </div>
  );
}
