import { cacheLife, cacheTag } from "next/cache";
import { publicClient } from "./supabase";
import { FALLBACK_MENU } from "./fallback-menu";
import type { Menu } from "./menu-types";

type Row = {
  id: string; name: string; coffee: boolean; instore: boolean;
  items: { id: string; name: string; description: string; price: number; image_url: string; popular: boolean }[];
};

// Cached for everyone; the admin calls updateTag("menu") after every edit so changes show at once.
export async function getMenu(): Promise<Menu> {
  "use cache";
  cacheTag("menu");
  try {
    const { data, error } = await publicClient()
      .from("categories")
      .select("id, name, coffee, instore, items(id, name, description, price, image_url, popular)")
      .order("sort")
      .order("sort", { referencedTable: "items" });
    if (error) throw error;
    cacheLife("minutes");
    return {
      online: true,
      categories: (data as Row[])
        .filter((c) => c.items.length)
        .map(({ items, ...c }) => ({
          ...c,
          items: items.map(({ image_url, ...i }) => ({ ...i, image: image_url })),
        })),
    };
  } catch (err) {
    console.warn("Menu: using built-in fallback:", err instanceof Error ? err.message : err);
    // "minutes" not "seconds": a cache expiring under 5 min is excluded from prerender and breaks the build.
    cacheLife("minutes");
    return { online: false, categories: FALLBACK_MENU };
  }
}
