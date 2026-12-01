#!/usr/bin/env node
// Add four descriptive columns to a grounded-feedback fixture (first used for the file of 1 December 2026).
// They describe who rates; the count rule does not use them.
//
//   node fixtures/add-rater-columns.mjs <fixture.csv> <first-funder.json> <out.csv>
//
//   agent_raters                 distinct raters of the agent among the rows of this file
//   agent_largest_rater_share    rows of the agent's largest rater divided by the agent's rows in this file (4 decimals)
//   rater_first_funder           sender of the earliest inbound ETH or listed-stablecoin transfer to the rater on Base
//                                (from the output of erc8004-raters-first-funder.mjs; empty when none was found)
//   raters_sharing_first_funder  raters of this file with that same first funder (1: not shared)
//
// The first two are recounted from the file by check-fixture.mjs. No dependencies; Node 18 or later.

import { readFileSync, writeFileSync } from "node:fs";

const [inFile, funderFile, outFile] = process.argv.slice(2);
if (!inFile || !funderFile || !outFile) {
  console.error("usage: node fixtures/add-rater-columns.mjs <fixture.csv> <first-funder.json> <out.csv>");
  process.exit(2);
}

// RFC 4180 parser: quoted fields, doubled quotes, commas and newlines inside quotes.
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}
const quote = (v) => (/[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v);

const [header, ...body] = parseCsv(readFileSync(inFile, "utf8"));
const NEW = ["agent_raters", "agent_largest_rater_share", "rater_first_funder", "raters_sharing_first_funder"];
for (const c of NEW) if (header.includes(c)) { console.error(`the file already has the column ${c}`); process.exit(1); }
const iAgent = header.indexOf("agent_id"), iRater = header.indexOf("rater");
if (iAgent < 0 || iRater < 0) { console.error("the file needs the columns agent_id and rater"); process.exit(1); }

const perAgent = new Map();
for (const r of body) {
  const m = perAgent.get(r[iAgent]) || new Map();
  m.set(r[iRater], (m.get(r[iRater]) || 0) + 1);
  perAgent.set(r[iAgent], m);
}

const funders = JSON.parse(readFileSync(funderFile, "utf8"));
const firstFunder = new Map(funders.result.map((x) => [String(x.rater).toLowerCase(), x.first_funder ? String(x.first_funder).toLowerCase() : ""]));
const ratersInFile = new Set(body.map((r) => r[iRater]));
const missing = [...ratersInFile].filter((a) => !firstFunder.has(a));
if (missing.length) { console.error(`no first-funder reading for ${missing.length} rater(s): ${missing.slice(0, 3).join(", ")}`); process.exit(1); }
const sharing = new Map();
for (const a of ratersInFile) { const f = firstFunder.get(a); if (f) sharing.set(f, (sharing.get(f) || 0) + 1); }

const out = [header.concat(NEW).join(",")];
for (const r of body) {
  const m = perAgent.get(r[iAgent]);
  const rowsOfAgent = [...m.values()].reduce((a, b) => a + b, 0);
  const largest = Math.max(...m.values());
  const f = firstFunder.get(r[iRater]);
  out.push(r.concat([String(m.size), (largest / rowsOfAgent).toFixed(4), f, f ? String(sharing.get(f)) : ""]).map(quote).join(","));
}
writeFileSync(outFile, out.join("\n") + "\n");
console.log(`${body.length} rows written to ${outFile} with ${NEW.length} new columns; first funders read at ${funders.measured_at}`);
