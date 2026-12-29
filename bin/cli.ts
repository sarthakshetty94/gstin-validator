#!/usr/bin/env node
/**
 * Command-line GSTIN validator: `gstin-validator 27AAPFU0939F1ZV`
 * Prints the parsed parts as a compact table and exits non-zero when invalid.
 */
import { validateGstin } from "../src/gstin.ts";

const [gstin, ...extra] = process.argv.slice(2);

if (!gstin || extra.length > 0 || gstin === "--help" || gstin === "-h") {
  const usage = "Usage: gstin-validator <GSTIN>";
  if (gstin === "--help" || gstin === "-h") {
    console.log(usage);
  } else {
    console.error(usage);
    process.exitCode = 2;
  }
} else {
  const result = validateGstin(gstin);
  if (!result.valid || !result.parsed) {
    console.error(`Invalid GSTIN: ${gstin}`);
    for (const reason of result.reasons) console.error(`  - ${reason}`);
    process.exitCode = 1;
  } else {
    const p = result.parsed;
    const rows: Array<[string, string]> = [
      ["GSTIN", gstin.toUpperCase()],
      ["State", `${p.stateCode} (${p.stateName})`],
      ["PAN", p.pan],
      ["Entity", `${p.entityNumber} (${p.entityType})`],
      ["Default flag", p.defaultFlag ? "Z" : "missing"],
      ["Checksum", p.checksum],
      ["Valid", "yes"],
    ];
    const width = Math.max(...rows.map(([label]) => label.length));
    for (const [label, value] of rows) console.log(`${label.padEnd(width)}  ${value}`);
  }
}
