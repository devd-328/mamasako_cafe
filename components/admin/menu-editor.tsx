"use client";

import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Pencil, Plus } from "lucide-react";
import { browserClient } from "@/lib/supabase";
import { pkr } from "@/lib/site";
import { refreshMenu } from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Item = {
  id: string; category_id: string; name: string; description: string; price: number;
  image_url: string; sort: number; available: boolean; popular: boolean;
};
type Category = { id: string; name: string; sort: number; coffee: boolean; instore: boolean; visible: boolean; items: Item[] };
type Draft = Omit<Item, "id" | "sort" | "available" | "popular"> & { id?: string };

const sb = () => browserClient();

// Every write goes through RLS (staff only); afterwards the public site's menu cache is refreshed.
async function afterWrite() {
  const { data } = await sb().auth.getSession();
  if (data.session) await refreshMenu(data.session.access_token).catch(() => toast.warning("Saved, but the website may take a minute to show it."));
}

// Staff see every category and item, including hidden ones (RLS).
const fetchMenu = (set: (c: Category[]) => void) =>
  sb().from("categories").select("*, items(*)").order("sort").order("sort", { referencedTable: "items" })
    .then(({ data, error }) => {
      if (error) toast.error("Couldn't load the menu: " + error.message);
      set((data as Category[]) ?? []);
    });

export function MenuEditor() {
  const [cats, setCats] = useState<Category[] | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetchMenu(setCats);
  useEffect(() => { fetchMenu(setCats); }, []);

  async function patchItem(item: Item, patch: Partial<Item>) {
    setCats((prev) => prev!.map((c) => ({ ...c, items: c.items.map((i) => (i.id === item.id ? { ...i, ...patch } : i)) })));
    const { error } = await sb().from("items").update(patch).eq("id", item.id);
    if (error) { toast.error("Couldn't save: " + error.message); return load(); }
    afterWrite();
  }

  async function patchCategory(cat: Category, patch: Partial<Category>) {
    setCats((prev) => prev!.map((c) => (c.id === cat.id ? { ...c, ...patch } : c)));
    const { error } = await sb().from("categories").update(patch).eq("id", cat.id);
    if (error) { toast.error("Couldn't save: " + error.message); return load(); }
    afterWrite();
  }

  async function saveDraft(e: FormEvent) {
    e.preventDefault();
    if (!draft) return;
    const row = {
      category_id: draft.category_id, name: draft.name.trim(), description: draft.description.trim(),
      price: Math.round(Number(draft.price)), image_url: draft.image_url.trim(),
    };
    if (!row.name) return toast.error("Give the item a name.");
    if (!Number.isFinite(row.price) || row.price <= 0) return toast.error("Price must be more than 0.");
    if (row.image_url && !/^https?:\/\//.test(row.image_url)) return toast.error("Image link must start with http:// or https://");

    setSaving(true);
    const cat = cats!.find((c) => c.id === row.category_id)!;
    const { error } = draft.id
      ? await sb().from("items").update(row).eq("id", draft.id)
      : await sb().from("items").insert({ ...row, sort: Math.max(-1, ...cat.items.map((i) => i.sort)) + 1 });
    setSaving(false);
    if (error) return toast.error(error.code === "23505" ? "There's already an item with that name in this category." : "Couldn't save: " + error.message);
    toast.success(draft.id ? "Item updated" : "Item added");
    setDraft(null);
    await load();
    afterWrite();
  }

  if (!cats) return <p className="text-muted-foreground">Loading menu…</p>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-semibold">Menu</h1>
        <p className="text-sm text-muted-foreground">Changes show on the website straight away. Switch an item off to hide it, for example when it&apos;s sold out.</p>
      </div>

      {cats.map((cat) => (
        <section key={cat.id} className={cn("rounded-3xl bg-card p-4 shadow-sm md:p-6", !cat.visible && "opacity-70")}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h2 className="font-heading text-xl font-semibold">{cat.name}</h2>
            {cat.coffee && <Badge variant="secondary">Free cookie</Badge>}
            {cat.instore && <Badge variant="secondary">In store only</Badge>}
            <label className="ml-auto flex min-h-11 items-center gap-2 text-sm">
              <Switch checked={cat.visible} onCheckedChange={(v) => patchCategory(cat, { visible: v })} />
              {cat.visible ? "Shown on website" : "Hidden"}
            </label>
            <Button variant="outline" onClick={() => setDraft({ category_id: cat.id, name: "", description: "", price: 0, image_url: "" })}>
              <Plus className="size-4" /> Add item
            </Button>
          </div>

          <ul className="divide-y divide-border">
            {cat.items.map((item) => (
              <li key={item.id} className={cn("flex flex-wrap items-center gap-3 py-3", !item.available && "opacity-60")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image_url || undefined} alt="" className="size-14 shrink-0 rounded-xl bg-secondary object-cover" />
                <div className="min-w-0 flex-1 basis-40">
                  <p className="font-semibold">{item.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{item.description}</p>
                </div>
                <span className="w-24 text-right font-bold">{pkr(item.price)}</span>
                <label className="flex min-h-11 items-center gap-2 text-xs">
                  <Switch checked={item.available} onCheckedChange={(v) => patchItem(item, { available: v })} aria-label={`${item.name} available`} />
                  <span className="w-14">{item.available ? "On sale" : "Hidden"}</span>
                </label>
                <label className="flex min-h-11 items-center gap-2 text-xs">
                  <Switch checked={item.popular} onCheckedChange={(v) => patchItem(item, { popular: v })} aria-label={`${item.name} popular`} />
                  <span className="w-14">Popular</span>
                </label>
                <Button variant="ghost" size="icon" className="size-11" aria-label={`Edit ${item.name}`}
                  onClick={() => setDraft({ id: item.id, category_id: item.category_id, name: item.name, description: item.description, price: item.price, image_url: item.image_url })}>
                  <Pencil className="size-4" />
                </Button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <Dialog open={!!draft} onOpenChange={(open) => !open && setDraft(null)}>
        <DialogContent className="sm:max-w-md">
          {draft && (
            <form onSubmit={saveDraft} className="grid gap-4">
              <DialogHeader><DialogTitle className="font-heading text-xl">{draft.id ? "Edit item" : "New item"}</DialogTitle></DialogHeader>
              <div className="grid gap-1.5">
                <Label htmlFor="d-name">Name</Label>
                <Input id="d-name" value={draft.name} maxLength={80} onChange={(e) => setDraft({ ...draft, name: e.target.value })} required />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="d-desc">Description</Label>
                <Textarea id="d-desc" value={draft.description} maxLength={200} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-1.5">
                  <Label htmlFor="d-price">Price (PKR)</Label>
                  <Input id="d-price" type="number" min={1} step={1} inputMode="numeric" value={draft.price || ""} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} required />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="d-cat">Category</Label>
                  <select id="d-cat" value={draft.category_id} onChange={(e) => setDraft({ ...draft, category_id: e.target.value })}
                    className="h-8 rounded-lg border border-input bg-transparent px-2 text-sm">
                    {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="d-img">Image link</Label>
                {/* shortcut: paste a URL for now; upload to Supabase Storage is the next dashboard feature */}
                <Input id="d-img" type="url" placeholder="https://…" value={draft.image_url} onChange={(e) => setDraft({ ...draft, image_url: e.target.value })} />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDraft(null)}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
