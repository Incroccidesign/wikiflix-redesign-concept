import { createClient } from "@supabase/supabase-js";
import { buildSeedRows } from "@/lib/seed-data";
import type { Database } from "@/lib/supabase/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
}

const supabase = createClient<Database>(supabaseUrl, serviceRoleKey, {
  auth: {
    persistSession: false
  }
});

const rows = buildSeedRows();

const { error } = await supabase.from("films").upsert(rows, {
  onConflict: "slug"
});

if (error) {
  throw error;
}

console.log(`Seeded ${rows.length} WikiFlix Redesign Concept films into Supabase.`);
