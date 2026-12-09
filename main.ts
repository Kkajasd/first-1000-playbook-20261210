// The First $1,000 Playbook — writes the plan to /output/entry.txt
// Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Day 1: pick one customer — Etsy sellers with 50+ listings and stale titles.",
  "Join three seller Facebook groups and r/EtsySellers; offer a free audit of 3 listings.",
  "Day 2: deliver the audits. Each shows before/after titles and the search terms added.",
  "Charge $250 per shop for a full 50-listing rewrite, 50% upfront via PayPal.",
  "Day 3-4: run the agent on shop one — rewrite titles, descriptions, tags; seller approves in a shared doc, then publish.",
  "Day 5: shops two and three, same playbook, batch the agent runs overnight.",
  "Day 6: shop four, plus ask each happy seller for one referral.",
  "Day 7: collect final payments — $250 x 4 = $1,000, landing in PayPal the same day.",
  "Startup cost: $0 — free agent runtime, free groups, free PayPal invoicing.",
  "Why it works: sellers already earn from listings, so better copy pays for itself in days — $250 beats an hour of a copywriter.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
