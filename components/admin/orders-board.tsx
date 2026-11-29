"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { MessageCircle, Phone } from "lucide-react";
import { browserClient } from "@/lib/supabase";
import { pkr, waNumber } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Order = {
  id: number; created_at: string; mode: "Delivery" | "Pick-up"; name: string; phone: string;
  address: string; note: string; subtotal: number; free_cookies: number; status: Status;
  lines: { item_id: string; name: string; price: number; qty: number }[];
};
const STATUSES = ["new", "confirmed", "ready", "delivered", "cancelled"] as const;
type Status = (typeof STATUSES)[number];
const OPEN: Status[] = ["new", "confirmed", "ready"];
const FILTERS = { open: "Open", done: "Done", all: "All" } as const;
type Filter = keyof typeof FILTERS;

const STATUS_STYLE: Record<Status, string> = {
  new: "bg-chart-1 text-primary",
  confirmed: "bg-accent text-accent-foreground",
  ready: "bg-primary text-primary-foreground",
  delivered: "bg-secondary text-muted-foreground",
  cancelled: "bg-destructive/10 text-destructive",
};

const time = (iso: string) => new Date(iso).toLocaleString("en-PK", { hour: "numeric", minute: "2-digit", day: "numeric", month: "short" });
const isToday = (iso: string) => new Date(iso).toDateString() === new Date().toDateString();

export function OrdersBoard() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [filter, setFilter] = useState<Filter>("open");

  useEffect(() => {
    const sb = browserClient();
    sb.from("orders").select("*").order("id", { ascending: false }).limit(200).then(({ data, error }) => {
      if (error) toast.error("Couldn't load orders: " + error.message);
      setOrders((data as Order[]) ?? []);
    });
    // Live: new orders and status changes from other devices appear without a refresh
    const upsert = (o: Order) =>
      setOrders((prev) => (prev ? [o, ...prev.filter((p) => p.id !== o.id)].sort((a, b) => b.id - a.id) : prev));
    const channel = sb
      .channel("orders")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "orders" }, ({ new: row }) => {
        const o = row as Order;
        toast.success(`New order #${o.id} from ${o.name}`, { description: pkr(o.subtotal) });
        upsert(o);
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "orders" }, ({ new: row }) => upsert(row as Order))
      .subscribe();
    return () => { sb.removeChannel(channel); };
  }, []);

  async function setStatus(o: Order, status: Status) {
    const before = o.status;
    setOrders((prev) => prev!.map((p) => (p.id === o.id ? { ...p, status } : p)));
    const { error } = await browserClient().from("orders").update({ status }).eq("id", o.id);
    if (error) {
      toast.error("Couldn't update order: " + error.message);
      setOrders((prev) => prev!.map((p) => (p.id === o.id ? { ...p, status: before } : p)));
    }
  }

  if (!orders) return <p className="text-muted-foreground">Loading orders…</p>;

  const today = orders.filter((o) => isToday(o.created_at) && o.status !== "cancelled");
  const shown = orders.filter((o) => filter === "all" || (filter === "open") === OPEN.includes(o.status));
  const stats = [
    ["Open orders", orders.filter((o) => OPEN.includes(o.status)).length],
    ["Orders today", today.length],
    ["Sales today", pkr(today.reduce((n, o) => n + o.subtotal, 0))],
    ["Free cookies today", today.reduce((n, o) => n + o.free_cookies, 0)],
  ] as const;

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-3xl font-semibold">Orders</h1>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-card p-4 shadow-sm">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-2" role="group" aria-label="Filter orders">
        {(Object.keys(FILTERS) as Filter[]).map((f) => (
          <button
            key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
            className={cn("min-h-11 rounded-full px-5 text-sm font-semibold", filter === f ? "bg-primary text-primary-foreground" : "bg-card")}
          >
            {FILTERS[f]}
          </button>
        ))}
      </div>

      {!shown.length && <p className="rounded-2xl bg-card p-8 text-center text-muted-foreground">No {filter === "all" ? "" : FILTERS[filter].toLowerCase() + " "}orders yet. New ones appear here instantly.</p>}

      <div className="grid gap-4 xl:grid-cols-2">
        {shown.map((o) => (
          <Card key={o.id} className={cn(o.status === "new" && "ring-2 ring-chart-1")}>
            <CardHeader className="flex flex-row flex-wrap items-center gap-2">
              <span className="font-heading text-xl font-semibold">#{o.id}</span>
              <Badge variant="outline">{o.mode}</Badge>
              <span className="text-xs text-muted-foreground">{time(o.created_at)}</span>
              <label className="ml-auto">
                <span className="sr-only">Status of order {o.id}</span>
                <select
                  value={o.status}
                  onChange={(e) => setStatus(o, e.target.value as Status)}
                  className={cn("min-h-9 cursor-pointer rounded-full border-0 px-3 text-sm font-semibold capitalize", STATUS_STYLE[o.status])}
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <b>{o.name}</b>
                <a href={`tel:${o.phone}`} className="inline-flex items-center gap-1 underline-offset-2 hover:underline"><Phone className="size-3.5" />{o.phone}</a>
                <a href={`https://wa.me/${waNumber(o.phone)}`} target="_blank" rel="noopener" className="inline-flex items-center gap-1 underline-offset-2 hover:underline"><MessageCircle className="size-3.5" />WhatsApp</a>
              </div>
              {o.mode === "Delivery" && <p><span className="text-muted-foreground">Address: </span>{o.address}</p>}
              {o.note && <p className="rounded-lg bg-accent px-3 py-2">Note: {o.note}</p>}
              <ul className="divide-y divide-dashed divide-border">
                {o.lines.map((l) => (
                  <li key={l.item_id} className="flex justify-between py-1.5">
                    <span>{l.qty} × {l.name}</span><span>{pkr(l.qty * l.price)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between border-t-2 border-primary pt-2 font-bold">
                <span>{o.free_cookies ? `+ ${o.free_cookies} free cookie${o.free_cookies > 1 ? "s" : ""}` : ""}</span>
                <span>{pkr(o.subtotal)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
