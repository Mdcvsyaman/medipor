import clsx from "clsx";

type FooterProps = {
  text?: string;
  className?: string;
};

export default function Footer({
  text = "© 2026 Medipor. All rights reserved.",
  className,
}: FooterProps) {
  return (
    <footer
      className={clsx(
        "w-full h-12 border-t bg-white flex items-center justify-center text-xs text-gray-500",
        className
      )}
    >
      {text}
    </footer>
  );
}
