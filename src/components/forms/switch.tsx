import { type InputHTMLAttributes } from "react";
import clsx from "clsx";

type SwitchProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  description?: string;
};

export default function Switch({
  label,
  description,
  className,
  ...props
}: SwitchProps) {
  return (
    <label className="flex items-start justify-between w-full cursor-pointer select-none">
      <div className="flex flex-col">
        {label && (
          <span className="text-sm font-medium text-gray-800">
            {label}
          </span>
        )}
        {description && (
          <span className="text-xs text-gray-500">
            {description}
          </span>
        )}
      </div>

      <div className="relative ml-4">
        <input
          type="checkbox"
          className="sr-only peer"
          {...props}
        />

        <div
          className={clsx(
            "w-12 h-6 bg-gray-300 rounded-full transition-colors peer-checked:bg-blue-600",
            className
          )}
        />

        <div
          className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-6"
        />
      </div>
    </label>
  );
}
