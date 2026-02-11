import { type ReactNode } from "react";
import clsx from "clsx";

type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
};

export default function PageHeader({
  title,
  description,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={clsx(
        "w-full flex flex-col gap-2 mb-6",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">
          {title}
        </h1>

        {actions && (
          <div className="flex items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      {description && (
        <p className="text-sm text-gray-600 max-w-2xl">
          {description}
        </p>
      )}
    </header>
  );
}
