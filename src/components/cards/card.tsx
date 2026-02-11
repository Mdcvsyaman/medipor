import { type ReactNode } from "react";
import clsx from "clsx";

type CardProps = {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  shadow?: "none" | "sm" | "md";
  rounded?: "sm" | "md" | "lg";
};

export default function Card({
  children,
  className,
  padding = "md",
  shadow = "sm",
  rounded = "md",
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

  const radiuses = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
  };

  return (
    <div
      className={clsx(
        "bg-white border border-gray-200",
        paddings[padding],
        shadows[shadow],
        radiuses[rounded],
        className
      )}
    >
      {children}
    </div>
  );
}
