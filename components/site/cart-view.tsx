"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "./cart";
import { QtyControl } from "./item-card";
import { browserClient } from "@/lib/supabase";
import { COOKIE_IMG, WHATSAPP, pkr } from "@/lib/site";

type Fields = { mode: string; name: string; phone: string; address: string; note: string };
type Field = keyof Fields;

const plural = (n: number, w: string) => `${n} ${w}${n > 1 ? "s" : ""}`;

export function CartView() {
  const cart = useCart();
  const [mode, setMode] = useState("Delivery");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState<{ no: number; link: string } | null>(null);

  if (placed) {
    return (
      <div className="panel empty-cart" style={{ gridColumn: "1/-1" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={COOKIE_IMG} alt="" />
        <h2>Order #{placed.no} received</h2>
        <p>Send the WhatsApp message so we can confirm it. WhatsApp didn&apos;t open? <a href={placed.link} target="_blank" rel="noopener">Open it here</a>.</p>
        <Link className="btn" href="/menu">Back to the menu</Link>
      </div>
    );
  }

  if (!cart.ready) return null;

  if (!cart.count) {
    return (
      <div className="panel empty-cart" style={{ gridColumn: "1/-1" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={COOKIE_IMG} alt="" />
        <h2>Your cart is empty</h2>
        <p>A free cookie is waiting for your first coffee.</p>
        <Link className="btn" href="/menu">Browse the menu</Link>
      </div>
    );
  }

  function orderLink(v: Fields, orderNo?: number) {
    const msg = [
      `Hi Mamasako! New ${v.mode.toLowerCase()} order${orderNo ? " #" + orderNo : ""}:`, "",
      ...cart.lines.map((l) => `${l.qty} × ${l.item.name} (${pkr(l.qty * l.item.price)})`), "",
      `Subtotal: ${pkr(cart.total)}`,
      cart.coffees && `Plus ${plural(cart.coffees, "free cookie")}`,
      `Name: ${v.name}`, `Phone: ${v.phone}`,
      v.mode === "Delivery" && `Address: ${v.address}`,
      v.note && `Note: ${v.note}`,
    ].filter((l) => l !== false && l !== 0).join("\n");
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const v: Fields = { mode, name: raw.name.trim(), phone: raw.phone.trim(), address: (raw.address ?? "").trim(), note: raw.note.trim() };
    const problems: Partial<Record<Field, string>> = {};
    if (!v.name) problems.name = "Enter your name";
    if (!/^\+?[\d -]{10,15}$/.test(v.phone)) problems.phone = "Enter a valid phone number";
    if (v.mode === "Delivery" && !v.address) problems.address = "Enter your delivery address";
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return; }

    setBusy(true);
    const win = window.open("", "_blank"); // opened before the await so popup blockers still allow it
    let orderNo: number | undefined;
    // A failed save must not lose the order: WhatsApp still opens, just without an order number.
    if (cart.menu.online) {
      const { data, error } = await browserClient().rpc("place_order", {
        p_mode: v.mode, p_name: v.name, p_phone: v.phone, p_note: v.note,
        p_address: v.mode === "Delivery" ? v.address : "",
        p_lines: cart.lines.map((l) => ({ item_id: l.item.id, qty: l.qty })),
      });
      if (error) console.warn("Order not saved:", error.message);
      else orderNo = data as number;
    }
    const link = orderLink(v, orderNo);
    if (win) { win.opener = null; win.location.href = link; } else location.href = link;
    setBusy(false);
    if (orderNo) { setPlaced({ no: orderNo, link }); cart.clear(); }
  }

  const err = (f: Field) => errors[f] && <p className="err">{errors[f]}</p>;
  const clearErr = (f: Field) => errors[f] && setErrors({ ...errors, [f]: undefined });

  return (
    <>
      <section className="panel">
        <h2>Your order</h2>
        <div>
          {cart.lines.map(({ item, cat, qty }) => (
            <div className="cline" key={item.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt="" />
              <div>
                <b>{item.name}</b><small>{pkr(item.price)} each</small>
                <div className="qty" style={{ marginTop: 8 }}><QtyControl item={item} cat={cat} /></div>
              </div>
              <div className="right">
                <span className="line-total">{pkr(qty * item.price)}</span>
                <button className="remove" type="button" onClick={() => cart.setQty(item.id, 0)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 14 }}><Link className="link-arrow" href="/menu">+ Add more items</Link></p>
      </section>
      <aside className="panel summary">
        <h2>Checkout</h2>
        {cart.coffees > 0 && (
          <div className="free">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={COOKIE_IMG} alt="" />+ {plural(cart.coffees, "free cookie")} with your coffee{cart.coffees > 1 ? "s" : ""}
          </div>
        )}
        <form className="form" onSubmit={submit} noValidate>
          <div className="seg" role="radiogroup" aria-label="Order type">
            {["Delivery", "Pick-up"].map((m) => (
              <label key={m}><input type="radio" name="mode" value={m} checked={mode === m} onChange={() => setMode(m)} />{m}</label>
            ))}
          </div>
          <div>
            <label htmlFor="f-name">Your name</label>
            <input className="field" id="f-name" name="name" autoComplete="name" maxLength={100} aria-invalid={!!errors.name || undefined} onInput={() => clearErr("name")} />
            {err("name")}
          </div>
          <div>
            <label htmlFor="f-phone">Phone</label>
            <input className="field" id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="03xx xxxxxxx" aria-invalid={!!errors.phone || undefined} onInput={() => clearErr("phone")} />
            {err("phone")}
          </div>
          {mode === "Delivery" && (
            <div>
              <label htmlFor="f-addr">Delivery address</label>
              <input className="field" id="f-addr" name="address" autoComplete="street-address" maxLength={300} placeholder="House, street, block / society" aria-invalid={!!errors.address || undefined} onInput={() => clearErr("address")} />
              {err("address")}
            </div>
          )}
          <div>
            <label htmlFor="f-note">Note (optional)</label>
            <input className="field" id="f-note" name="note" maxLength={300} placeholder="Less sugar, extra shot…" />
          </div>
          <div>
            <div className="sum-row"><span>Subtotal</span><span>{pkr(cart.total)}</span></div>
            <div className="sum-row"><span>Delivery</span><span>Confirmed on WhatsApp</span></div>
            <div className="sum-row total"><span>Total</span><span>{pkr(cart.total)}</span></div>
          </div>
          <button className="btn block" type="submit" disabled={busy}>
            <svg><use href="#i-wa" /></svg> {busy ? "Placing order…" : "Place order on WhatsApp"}
          </button>
          <p className="fine">Your order opens in WhatsApp, ready to send to Mamasako.</p>
        </form>
      </aside>
    </>
  );
}
