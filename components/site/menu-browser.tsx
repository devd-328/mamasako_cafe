"use client";

import { useEffect, useRef, useState } from "react";
import { ItemCard } from "./item-card";
import type { Category } from "@/lib/menu-types";

export function MenuBrowser({ categories }: { categories: Category[] }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(categories[0]?.id);
  const tabsRef = useRef<HTMLElement>(null);
  const query = q.trim().toLowerCase();
  const shown = categories
    .map((cat) => ({ cat, items: cat.items.filter((i) => i.name.toLowerCase().includes(query)) }))
    .filter((c) => c.items.length);

  // Highlight the tab of the category crossing the upper part of the screen
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    document.querySelectorAll(".cat").forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, [query]);

  useEffect(() => {
    const nav = tabsRef.current;
    const tab = nav?.querySelector<HTMLElement>(`a[href="#${CSS.escape(active ?? "")}"]`);
    if (nav && tab) nav.scrollTo({ left: tab.offsetLeft - nav.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <>
      <div className="catbar">
        <nav aria-label="Menu categories" ref={tabsRef}>
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className={c.id === active ? "active" : undefined}>{c.name}</a>
          ))}
        </nav>
      </div>
      <div className="wrap">
        <label className="search">
          <span className="sr-only">Search the menu</span>
          <input type="search" placeholder="Search for Pistachio Latte…" value={q} onChange={(e) => setQ(e.target.value)} />
          <span aria-hidden="true"><svg><use href="#i-search" /></svg></span>
        </label>
        {shown.map(({ cat, items }) => (
          <section className="cat" id={cat.id} key={cat.id}>
            <div className="cat-head">
              <h2>{cat.name}</h2>
              {cat.instore && <span className="note">In store only</span>}
            </div>
            <div className="grid">
              {items.map((item) => <ItemCard key={item.id} item={item} cat={cat} />)}
            </div>
          </section>
        ))}
        {!shown.length && <p className="nomatch">Nothing matches that. Try “latte”, “frappe” or “cookie”.</p>}
      </div>
    </>
  );
}
