import { placeFill } from "../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/server";

export default async function FillPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: instruments } = await supabase.from("instruments").select("*").order("symbol");
  const { data: mine } = await supabase.from("fills").select("*").eq("user_id", user!.id).order("created_at", { ascending: false });
  return (
    <div className="max-w-md font-mono">
      <h1 className="text-xs text-keel-ash">FILL · PAPER</h1>
      <form action={placeFill} className="mt-6 space-y-4">
        <select name="instrument" className="h-9 w-full border border-keel-lime/30 bg-keel-void px-2 text-sm" required>
          {(instruments || []).map((d) => <option key={d.id} value={d.id}>{d.symbol}</option>)}
        </select>
        <select name="side" className="h-9 w-full border border-keel-lime/30 bg-keel-void px-2 text-sm">
          <option value="buy">buy</option>
          <option value="sell">sell</option>
        </select>
        <Input name="qty" type="number" min={1} defaultValue={1} required />
        <Button type="submit">print</Button>
      </form>
      <ul className="mt-8 space-y-1 text-xs text-keel-ash">
        {(mine || []).map((m) => <li key={m.id}>{m.side} {m.qty}</li>)}
      </ul>
    </div>
  );
}
