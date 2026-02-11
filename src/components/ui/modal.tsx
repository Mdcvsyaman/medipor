import { type ReactNode } from "react";
import clsx from "clsx";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export default function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  className,
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      <div
        className={clsx(
          "relative bg-white rounded-lg shadow-lg w-full max-w-lg p-6 z-10",
          className
        )}
      >
        {title && (
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {title}
          </h2>
        )}

        <div className="mb-4">{children}</div>

        {footer && (
          <div className="mt-4 flex justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
