import clsx from "clsx";

type AvatarProps = {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
};

export default function Avatar({
  src,
  alt = "",
  size = "md",
  className,
}: AvatarProps) {
  const sizes = {
    sm: "h-6 w-6 text-xs",
    md: "h-8 w-8 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-16 w-16 text-lg",
  };

  return (
    <div
      className={clsx(
        "rounded-full overflow-hidden bg-gray-200 flex items-center justify-center text-gray-600",
        sizes[size],
        className
      )}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        alt?.charAt(0)?.toUpperCase() || "?"
      )}
    </div>
  );
}
