import { type ReactNode } from "react";
import clsx from "clsx";

type SidebarItem = {
  label: string;
  icon?: ReactNode;
  href?: string;
  active?: boolean;
};

type SidebarProps = {
  items: SidebarItem[];
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export default function Sidebar({
  items,
  header,
  footer,
  className,
}: SidebarProps) {
  return (
    <aside
      className={clsx(
        "w-64 h-full border-r bg-white flex flex-col",
        className
      )}
    >
      {header && (
        <div className="h-14 border-b flex items-center px-4">
          {header}
        </div>
      )}

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="flex flex-col gap-1 px-2">
          {items.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm",
                  item.active
                    ? "bg-blue-50 text-blue-700 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                )}
              >
                {item.icon && <span className="text-lg">{item.icon}</span>}
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {footer && (
        <div className="border-t px-4 py-3">
          {footer}
        </div>
      )}
    </aside>
  );
}
