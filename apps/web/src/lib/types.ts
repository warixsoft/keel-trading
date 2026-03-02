export type Profile = { id: string; full_name: string; email: string | null; role: "trader" | "staff" };
export type Instrument = { id: string; symbol: string; name: string; last_cents: number };
