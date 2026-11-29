import type { Metadata } from "next";
import { OrdersBoard } from "@/components/admin/orders-board";

export const metadata: Metadata = { title: "Orders" };
export const instant = false; // depends on the signed-in staff member

export default function OrdersPage() {
  return <OrdersBoard />;
}
