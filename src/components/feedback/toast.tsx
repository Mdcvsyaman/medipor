import { type ReactNode, useEffect } from "react";
import clsx from "clsx";

type ToastProps = {
  message: ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info";
  duration?: number;
  onClose?: () => void;
  className?: string;
};

export default function Toast({
  message,
  variant = "default",
  duration = 3000,
  onClose,
  className,
}: ToastProps) {
  useEffect(() => {
    if (!onClose) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const variants = {
    default: "bg-gray-800 text-white",
    success: "bg-green-600 text-white",
    warning: "bg-yellow-500 text-black",
    danger: "bg-red-600 text-white",
    info: "bg-blue-600 text-white",
  };

  return (
    <div
      className={clsx(
        "fixed bottom-6 right-6 z-50 rounded-md px-4 py-3 shadow-lg",
        variants[variant],
        className
      )}
    >
      {message}
    </div>
  );
}
