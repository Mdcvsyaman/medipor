import { type InputHTMLAttributes } from "react";
import clsx from "clsx";

type ToggleProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function Toggle({
  label,
  className,
  ...props
}: ToggleProps) {
  return (
    <label className="flex items-center justify-between w-full cursor-pointer select-none">
      {label && (
        <span className="text-sm text-gray-700 mr-3">
          {label}
        </span>
      )}

      <div className="relative">
        <input
          type="checkbox"
          className="sr-only peer"
          {...props}
        />

        <div
          className={clsx(
            "w-10 h-5 bg-gray-300 rounded-full transition-colors peer-checked:bg-blue-600",
            className
          )}
        />

        <div
          className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5"
        />
      </div>
    </label>
  );
}
