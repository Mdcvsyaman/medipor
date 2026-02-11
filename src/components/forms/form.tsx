import { type FormHTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";

type FormProps = FormHTMLAttributes<HTMLFormElement> & {
  children: ReactNode;
  className?: string;
  gap?: "sm" | "md" | "lg";
};

export default function Form({
  children,
  className,
  gap = "md",
  ...props
}: FormProps) {
  const gaps = {
    sm: "gap-3",
    md: "gap-5",
    lg: "gap-8",
  };

  return (
    <form
      className={clsx("flex flex-col w-full", gaps[gap], className)}
      {...props}
    >
      {children}
    </form>
  );
}
