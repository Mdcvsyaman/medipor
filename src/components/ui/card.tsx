import { type ReactNode } from "react";
import clsx from "clsx";

type CardProps = {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  shadow?: "none" | "sm" | "md";
  bordered?: boolean;
};

export default function Card({
  children,
  className,
  padding = "md",
  shadow = "sm",
  bordered = true,
}: CardProps) {
  const paddings = {
    none: "",
    sm: "p-2",
    md: "p-4",
    lg: "p-6",
  };

  const shadows = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
  };

  return (
    <div
      className={clsx(
        "bg-white rounded-lg",
        bordered && "border border-gray-200",
        paddings[padding],
        shadows[shadow],
        className
      )}
    >
      {children}
    </div>
  );
}
