import { StaffShell } from "@/components/admin/staff-shell";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return <StaffShell>{children}</StaffShell>;
}
