#!/usr/bin/env node
// Recount a fixture's published figures from the CSV alone, and check the
// invariants every row must meet. No dependencies; Node 18 or later.
//
//   node fixtures/check-fixture.mjs fixtures/erc8004-base-grounded-feedback-2026-10-14.csv
//
// Exit code 0 when every row passes, 1 when any invariant fails.

import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("usage: node fixtures/check-fixture.mjs <fixture.csv>");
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

const [header, ...body] = parseCsv(readFileSync(file, "utf8"));
const col = Object.fromEntries(header.map((h, i) => [h, i]));
const required = [
  "feedback_id", "agent_id", "rater", "feedback_at", "feedback_tx",
  "payment_tx", "payee", "amount_usd", "asset", "rail", "payment_at", "feedback_uri",
];
const missing = required.filter((c) => !(c in col));
if (missing.length) {
  console.error(`missing columns: ${missing.join(", ")}`);
  process.exit(1);
}

const get = (r, c) => r[col[c]];
const failures = [];
let failureCount = 0;
const fail = (n, why) => {
  failureCount++;
  if (failures.length < 20) failures.push(`row ${n}: ${why}`);
};
const hash = /^0x[0-9a-f]{64}$/;
const addr = /^0x[0-9a-f]{40}$/;
const caip10Base = /^eip155:8453:0x[0-9a-f]{40}$/;

body.forEach((r, i) => {
  const n = i + 2; // line number in the file, header is line 1
  if (r.length !== header.length) return fail(n, `${r.length} fields, expected ${header.length}`);
  if (!hash.test(get(r, "feedback_tx"))) fail(n, "feedback_tx is not a transaction hash");
  if (!hash.test(get(r, "payment_tx"))) fail(n, "payment_tx is not a transaction hash");
  if (!addr.test(get(r, "rater"))) fail(n, "rater is not a lower-case address");
  if (!caip10Base.test(get(r, "payee"))) fail(n, "payee is not a CAIP-10 address on Base (eip155:8453)");
  if (!["x402", "usdc_transfer"].includes(get(r, "rail"))) fail(n, `unknown rail "${get(r, "rail")}"`);
  const usd = Number(get(r, "amount_usd"));
  if (!(usd > 0)) fail(n, "amount_usd is not positive");
  const paid = Date.parse(get(r, "payment_at").replace(" ", "T").replace(/\+00$/, "Z"));
  const rated = Date.parse(get(r, "feedback_at").replace(" ", "T").replace(/\+00$/, "Z"));
  if (!(paid < rated)) fail(n, "payment_at is not before feedback_at");
});

// Who rates: recounted from the file for every fixture. The files from 1 December 2026 on carry four descriptive
// columns (added by add-rater-columns.mjs); when they are present, each row's values are checked against the recount.
const perAgent = new Map();
const perRater = new Map();
for (const r of body) {
  const m = perAgent.get(get(r, "agent_id")) || new Map();
  m.set(get(r, "rater"), (m.get(get(r, "rater")) || 0) + 1);
  perAgent.set(get(r, "agent_id"), m);
  perRater.set(get(r, "rater"), (perRater.get(get(r, "rater")) || 0) + 1);
}
const raterCols = ["agent_raters", "agent_largest_rater_share", "rater_first_funder", "raters_sharing_first_funder"];
const hasRaterCols = raterCols.every((c) => c in col);
const funderOf = new Map();
const sharing = new Map();
if (hasRaterCols) {
  body.forEach((r, i) => {
    const n = i + 2, a = get(r, "rater"), f = get(r, "rater_first_funder");
    if (f !== "" && !addr.test(f)) fail(n, "rater_first_funder is not a lower-case address");
    if (funderOf.has(a) && funderOf.get(a) !== f) fail(n, "one rater has two first funders in the file");
    funderOf.set(a, f);
  });
  for (const f of funderOf.values()) if (f) sharing.set(f, (sharing.get(f) || 0) + 1);
  body.forEach((r, i) => {
    const n = i + 2, m = perAgent.get(get(r, "agent_id"));
    const rowsOfAgent = [...m.values()].reduce((x, y) => x + y, 0), largest = Math.max(...m.values());
    const share = (largest / rowsOfAgent).toFixed(4), f = get(r, "rater_first_funder");
    if (Number(get(r, "agent_raters")) !== m.size) fail(n, `agent_raters is ${get(r, "agent_raters")}, the file holds ${m.size}`);
    if (get(r, "agent_largest_rater_share") !== share) fail(n, `agent_largest_rater_share is ${get(r, "agent_largest_rater_share")}, the file gives ${share}`);
    if (f && Number(get(r, "raters_sharing_first_funder")) !== sharing.get(f)) fail(n, `raters_sharing_first_funder is ${get(r, "raters_sharing_first_funder")}, the file holds ${sharing.get(f)}`);
  });
}

const distinct = (c) => new Set(body.map((r) => get(r, c))).size;
const amounts = body.map((r) => Number(get(r, "amount_usd"))).sort((a, b) => a - b);
const median = amounts.length % 2
  ? amounts[(amounts.length - 1) / 2]
  : (amounts[amounts.length / 2 - 1] + amounts[amounts.length / 2]) / 2;
const rails = {};
for (const r of body) rails[get(r, "rail")] = (rails[get(r, "rail")] || 0) + 1;
const assets = {};
for (const r of body) assets[get(r, "asset")] = (assets[get(r, "asset")] || 0) + 1;

console.log(`file            ${file}`);
console.log(`rows            ${body.length}`);
console.log(`distinct feedback_tx ${distinct("feedback_tx")}`);
console.log(`raters          ${distinct("rater")}`);
console.log(`agents          ${distinct("agent_id")}`);
console.log(`payment txs     ${distinct("payment_tx")}`);
console.log(`rail            ${Object.entries(rails).map(([k, v]) => `${k} ${v}`).join(", ")}`);
console.log(`asset           ${Object.entries(assets).map(([k, v]) => `${k} ${v}`).join(", ")}`);
console.log(`median payment  $${median.toFixed(2)}`);
console.log(`with a feedback URI ${body.filter((r) => get(r, "feedback_uri") !== "").length}`);
const byRows = [...perRater.values()].sort((a, b) => b - a);
const pct = (n) => `${((n / body.length) * 100).toFixed(1)}%`;
console.log(`largest rater   ${byRows[0]} rows (${pct(byRows[0])}); the three largest ${pct(byRows.slice(0, 3).reduce((a, b) => a + b, 0))}`);
console.log(`agents with one rater ${[...perAgent.values()].filter((m) => m.size === 1).length} of ${perAgent.size}`);
if (hasRaterCols) {
  const sharedRaters = [...funderOf.entries()].filter(([, f]) => f && sharing.get(f) > 1).map(([a]) => a);
  const sharedRows = sharedRaters.reduce((n, a) => n + perRater.get(a), 0);
  console.log(`first funders   ${[...sharing.values()].filter((n) => n > 1).length} shared by two or more raters; ${sharedRaters.length} raters and ${sharedRows} rows (${pct(sharedRows)}) behind them`);
  console.log(`raters without a first funder read ${[...funderOf.values()].filter((f) => f === "").length}`);
}

if (failureCount) {
  console.error(`\n${failureCount} invariant failure(s), first ${failures.length} shown:`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log("\nall rows pass: payment before rating, Base CAIP-10 payee, known rail, positive amount" + (hasRaterCols ? ", rater columns equal to the recount" : ""));
