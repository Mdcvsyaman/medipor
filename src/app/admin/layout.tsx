import type { ReactNode } from "react";
import PortalLayout from "@/layout/PortalLayout";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <PortalLayout>{children}</PortalLayout>;
}
