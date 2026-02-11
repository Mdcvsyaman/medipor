import { type ReactNode } from "react";
import clsx from "clsx";

type NavbarProps = {
  logo?: ReactNode;
  actions?: ReactNode;
  className?: string;
};

export default function Navbar({
  logo,
  actions,
  className,
}: NavbarProps) {
  return (
    <nav
      className={clsx(
        "w-full h-14 border-b bg-white px-4 flex items-center justify-between",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {logo && <div className="text-lg font-semibold">{logo}</div>}
      </div>

      {actions && (
        <div className="flex items-center gap-3">
          {actions}
        </div>
      )}
    </nav>
  );
}
