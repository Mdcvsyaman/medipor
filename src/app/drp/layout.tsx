import type { ReactNode } from "react";
import PortalLayout from "@/layout/PortalLayout";

export default function DrpLayout({ children }: { children: ReactNode }) {
  return <PortalLayout>{children}</PortalLayout>;
}
