import type { Metadata } from "next";
import { CartView } from "@/components/site/cart-view";

export const metadata: Metadata = {
  title: "My Cart",
  description: "Check your Mamasako order and send it to us on WhatsApp.",
};

export default function CartPage() {
  return (
    <main>
      <div className="page-head wrap">
        <h1>My cart</h1>
        <p>Check your order, then send it to us on WhatsApp.</p>
      </div>
      <div className="wrap cart-layout"><CartView /></div>
    </main>
  );
}
