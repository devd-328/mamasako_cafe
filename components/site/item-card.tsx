"use client";

import { useCart } from "./cart";
import { pkr } from "@/lib/site";
import type { Category, Item } from "@/lib/menu-types";

export function QtyControl({ item, cat }: { item: Item; cat: Category }) {
  const { qty, add, setQty } = useCart();
  if (cat.instore) return <span className="instore-only">Order<br />at the café</span>;
  const q = qty(item.id);
  return q ? (
    <div className="stepper pop" key={q}>
      <button type="button" onClick={() => setQty(item.id, q - 1)} aria-label={`Remove one ${item.name}`}>−</button>
      <span>{q}</span>
      <button type="button" onClick={() => add(item.id)} aria-label={`Add one more ${item.name}`}>+</button>
    </div>
  ) : (
    <button className="add" type="button" onClick={() => add(item.id)} aria-label={`Add ${item.name} to cart`}>+</button>
  );
}

export function ItemCard({ item, cat }: { item: Item; cat: Category }) {
  return (
    <article className="item">
      <div className="item-art">
        {cat.instore && <span className="tag">In store</span>}
        {/* eslint-disable-next-line @next/next/no-img-element -- remote images until they move to our storage */}
        <img src={item.image} alt={item.name} loading="lazy" width={300} height={300} />
      </div>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div className="item-foot">
        <span className="price">{pkr(item.price)}</span>
        <div className="qty"><QtyControl item={item} cat={cat} /></div>
      </div>
    </article>
  );
}
