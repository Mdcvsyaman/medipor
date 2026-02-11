import { type ReactNode } from "react";
import clsx from "clsx";

type Column<T> = {
  key: keyof T;
  header: string;
  render?: (value: any, row: T) => ReactNode;
  className?: string;
};

type TableProps<T> = {
  columns: Column<T>[];
  data: T[];
  className?: string;
  emptyText?: string;
};

export default function Table<T>({
  columns,
  data,
  className,
  emptyText = "Kayıt bulunamadı",
}: TableProps<T>) {
  return (
    <div className={clsx("w-full overflow-x-auto", className)}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-gray-100 border-b">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className={clsx(
                  "text-left px-4 py-2 font-medium text-gray-700",
                  col.className
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 && (
            <tr>
              <td
                colSpan={columns.length}
                className="text-center text-gray-500 py-6"
              >
                {emptyText}
              </td>
            </tr>
          )}

          {data.map((row, i) => (
            <tr
              key={i}
              className="border-b hover:bg-gray-50 transition-colors"
            >
              {columns.map((col) => {
                const value = row[col.key];
                return (
                  <td
                    key={String(col.key)}
                    className={clsx("px-4 py-2 text-gray-800", col.className)}
                  >
                    {col.render ? col.render(value, row) : value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
