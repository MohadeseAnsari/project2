import type { ReactNode } from "react";
import { WorkspaceShell } from "@/components/workspace/shell/WorkspaceShell";

export default function WorkspaceShellLayout({ children }: { children: ReactNode }) {
  return <WorkspaceShell>{children}</WorkspaceShell>;
}
