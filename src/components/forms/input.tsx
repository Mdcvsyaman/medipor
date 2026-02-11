import { type InputHTMLAttributes } from "react";
import clsx from "clsx";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export default function Input({
  label,
  error,
  className,
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}

      <input
        className={clsx(
          "w-full rounded-md border px-3 py-2 text-sm outline-none",
          error
            ? "border-red-500 focus:ring-red-300"
            : "border-gray-300 focus:ring-blue-300",
          className
        )}
        {...props}
      />

      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
