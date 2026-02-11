import { type ReactNode } from "react";
import clsx from "clsx";

type FormGroupProps = {
  label?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export default function FormGroup({
  label,
  description,
  children,
  className,
}: FormGroupProps) {
  return (
    <div className={clsx("flex flex-col gap-2 w-full", className)}>
      {label && (
        <div className="text-sm font-medium text-gray-800">
          {label}
        </div>
      )}

      {description && (
        <div className="text-xs text-gray-500">
          {description}
        </div>
      )}

      <div className="flex flex-col gap-2">
        {children}
      </div>
    </div>
  );
}
