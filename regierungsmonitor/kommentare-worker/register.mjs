import {readFileSync, writeFileSync} from "node:fs";
import {runInNewContext} from "node:vm";

const source = readFileSync(new URL("../zielregister.js", import.meta.url), "utf8");
const ids = runInNewContext(source + "\nregisterEntries.map(([id]) => id)");
if (!ids.length || new Set(ids).size !== ids.length || ids.some(id => !/^MV26-[\dA-Z-]+$/.test(id))) {
  throw new Error("Die Vorhaben-IDs des MV-Monitors konnten nicht übernommen werden.");
}
writeFileSync(new URL("./ziele.generated.json", import.meta.url), JSON.stringify(ids));
