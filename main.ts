import { mkdirSync, writeFileSync } from "node:fs";

// Undertow Maw: a current you cannot see, pulling you down into a mouth you cannot escape.
const ENTRY = "Undertow Maw";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
