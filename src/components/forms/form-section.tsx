import { type ReactNode } from "react";
import clsx from "clsx";

type FormSectionProps = {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export default function FormSection({
  title,
  description,
  children,
  className,
}: FormSectionProps) {
  return (
    <section
      className={clsx(
        "w-full border-b border-gray-200 pb-6 mb-6 last:border-b-0 last:pb-0 last:mb-0",
        className
      )}
    >
      {(title || description) && (
        <div className="mb-4">
          {title && (
            <h3 className="text-base font-semibold text-gray-900">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-sm text-gray-600 mt-1">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col gap-4">
        {children}
      </div>
    </section>
  );
}
