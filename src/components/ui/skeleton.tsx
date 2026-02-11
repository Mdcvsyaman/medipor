import clsx from "clsx";

type SkeletonProps = {
  className?: string;
  rounded?: "none" | "sm" | "md" | "lg" | "full";
};

export default function Skeleton({
  className,
  rounded = "md",
}: SkeletonProps) {
  const radiuses = {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    full: "rounded-full",
  };

  return (
    <div
      className={clsx(
        "animate-pulse bg-gray-200",
        radiuses[rounded],
        className
      )}
    />
  );
}
