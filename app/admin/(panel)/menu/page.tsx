import type { Metadata } from "next";
import { MenuEditor } from "@/components/admin/menu-editor";

export const metadata: Metadata = { title: "Menu" };
export const instant = false; // depends on the signed-in staff member

export default function MenuPage() {
  return <MenuEditor />;
}
