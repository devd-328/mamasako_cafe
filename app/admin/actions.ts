"use server";

import { updateTag } from "next/cache";
import { clientForToken } from "@/lib/supabase";

// Called after a menu edit so the public pages show it at once. Checks the caller is staff first.
export async function refreshMenu(accessToken: string) {
  const { data, error } = await clientForToken(accessToken).rpc("is_staff");
  if (error || data !== true) throw new Error("Not allowed");
  updateTag("menu");
}
