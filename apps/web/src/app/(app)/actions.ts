"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function placeFill(formData: FormData) {
  const supabase = createClient();
  const instrument = String(formData.get("instrument") || "");
  const side = String(formData.get("side") || "buy");
  const qty = Number(formData.get("qty") || 1);
  if (!instrument) return;
  await supabase.rpc("place_fill", { instrument, side, qty });
  revalidatePath("/home");
  revalidatePath("/fill");
}
export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
}
