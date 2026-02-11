import { type InputHTMLAttributes } from "react";
import clsx from "clsx";

type RadioProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export default function Radio({
  label,
  error,
  className,
  ...props
}: RadioProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          type="radio"
          className={clsx(
            "h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-300",
            className
          )}
          {...props}
        />
        {label}
      </label>

      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
