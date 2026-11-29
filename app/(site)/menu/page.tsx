import type { Metadata } from "next";
import { getMenu } from "@/lib/menu";
import { MenuBrowser } from "@/components/site/menu-browser";

export const metadata: Metadata = {
  title: "Menu",
  description: "Order hot coffee, iced lattes, frappes, shakes and cookies from Mamasako, Karachi.",
};

export default async function MenuPage() {
  const { categories } = await getMenu();
  return (
    <main>
      <div className="page-head wrap">
        <h1>Our menu</h1>
        <p>Tap + to add. Every coffee comes with a free cookie.</p>
      </div>
      <MenuBrowser categories={categories} />
    </main>
  );
}
