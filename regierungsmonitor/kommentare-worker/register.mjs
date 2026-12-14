import {readFileSync, writeFileSync} from "node:fs";
import {runInNewContext} from "node:vm";

const registers = [
  ["mv", "../zielregister.js", "registerEntries"],
  ["st", "../st26/zielregister.js", "stGoalRows"]
];
const goals = {};
for (const [country, path, rows] of registers) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  const ids = runInNewContext(source + `\n${rows}.map(([id]) => id)`);
  const pattern = new RegExp(`^${country.toUpperCase()}26-[\\dA-Z-]+$`);
  if (!ids.length || new Set(ids).size !== ids.length || ids.some(id => !pattern.test(id))) {
    throw new Error(`Die Vorhaben-IDs konnten nicht aus ${path} übernommen werden.`);
  }
  for (const id of ids) goals[id] = country;
}
writeFileSync(new URL("./ziele.generated.json", import.meta.url), JSON.stringify(goals));
