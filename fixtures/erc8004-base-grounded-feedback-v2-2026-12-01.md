# ERC-8004 feedback on Base that follows a payment from the rater, rule v2 (fixture, 1 Dec 2026)

`erc8004-base-grounded-feedback-v2-2026-12-01.csv` is the monthly re-run under rule v2, with four new columns that describe who rates. The earlier files stay as published.

**Cutoff:** 1 Dec 2026, 00:00 UTC. Built on 1 Dec 2026, 17:48 UTC. First funders read at 17:49 UTC. Payments are counted transfers in our ledger.

## The rule

Unchanged since 16 November. Every feedback entry in the Base Reputation Registry whose rater, **before** the rating, sent a counted stablecoin payment to an address that was the rated identity's address **at the time of that payment**, with the most recent such payment. The identity's address at a time is the owner of the registration then, read from the registry's own history, or its minting account or declared agent wallet from the mint on.

Definition: <https://agenticfinancegraph.com/def/rep.grounded.share.v2>. The notes of the [16 November file](erc8004-base-grounded-feedback-v2-2026-11-16.md) say how rule v2 came about and how it was checked.

## The figures

| | 14 Oct, rule v1 | 20 Oct, rule v1 | 1 Nov, rule v1 | 16 Nov, rule v2 | 1 Dec, rule v2 |
|---|---|---|---|---|---|
| feedback entries on Base | 514,096 | 553,819 | 631,230 | 638,946 | 644,835 |
| entries that follow a payment from the rater | 728 (0.142%) | 816 (0.147%) | 840 (0.133%) | 858 (0.134%) | **861 (0.134%)** |
| raters / agents behind those entries | 17 / 64 | 22 / 74 | 23 / 75 | 45 / 113 | 45 / 113 |
| payment transactions behind them | 107 | 165 | 189 | 241 | 244 |
| rail: `usdc_transfer` / `x402` | 725 / 3 | 813 / 3 | 837 / 3 | 834 / 24 | 813 / 48 |
| median payment | $0.03 | $0.03 | $0.03 | $0.03 | $0.03 |
| rows of the largest rater | 58.1% | 54.4% | 52.9% | 53.4% | 53.2% |
| rows of the three largest raters | 94.9% | 89.2% | 88.3% | 75.2% | 74.9% |
| agents with one rater in the file | 61 of 64 | 67 of 74 | 68 of 75 | 100 of 113 | 100 of 113 |

The last three rows are recounted from each file by `check-fixture.mjs`.

## What changed since 16 November

- **Three new entries.** One rater rated one agent (58492) three times on 20 November, each time about two and a half minutes after paying the agent's owner address $6, $6 and $5. All 858 entries of the 16 November file are still in.
- **A fixed pick for the rail column.** A payment between two agents is in our ledger twice: as the payer's payment (read as `x402` when a facilitator landed it) and as the recipient's income (read as a plain transfer). Both are the same transfer, at the same block time, and both qualify. Until now the database chose between them, so the rail of such a row could change from one run to the next. From this file on the `x402` reading is taken first, then the lower event id. Run again at the 16 November cutoff, the fixed pick gives the same 858 entries with 810 / 48 where that file says 834 / 24, and one row names another payment of the same rater made in the same second. The count of entries does not depend on the pick.

## Four new columns

They describe who rates. The count rule does not use them.

| column | meaning |
|---|---|
| `agent_raters` | distinct raters of the agent among the rows of this file |
| `agent_largest_rater_share` | rows of the agent's largest rater divided by the agent's rows in this file |
| `rater_first_funder` | sender of the earliest inbound transfer to the rater on Base: ETH, or USDC, USDbC, USDT, DAI, EURC or WETH by contract address |
| `raters_sharing_first_funder` | raters of this file with that same first funder (1: not shared) |

`payee_role`, added on 16 November, is as before: 860 `owner`, 1 `agent_wallet`.

What they show in this file:

- **Few raters, and most agents have one.** 45 raters wrote the 861 entries; the largest wrote 458 (53.2%) and the three largest 74.9%. 100 of the 113 agents have a single rater in the file.
- **Shared first funders.** Five first funders are each shared by two or more raters: 18 raters, who wrote 148 of the entries (17.2%). The largest group is seven raters first funded by one contract (0xd152…2150) with 0.1 USDC each on 22 February 2026; they wrote 124 entries. The two largest raters each have a first funder of their own.
- **First funded by an address they paid and rated.** Five raters, with 51 entries between them, received their first transfer from an address that they also paid as the address of an agent they rated.
- **First funded by another rater.** Four raters, with 18 entries. Three of them were first funded by one address (0xd386…d474), which is itself a rater in this file.
- On 3 November, with the 23 raters of the 1 November file, we found no rater of either of the last two kinds. All five of the first kind are among the raters that entered since, and so is the address 0xd386…d474. Since 7 November our ledger reads the income of every ranked wallet, so it holds more raters' payments than it did.

A shared first funder, or a first funder that is later paid, is a pattern for a reader to weigh. It is not a finding about any rater, and chain data does not show who controls an address.

One trap for anyone repeating the first-funder read: without a contract filter, the earliest inbound transfer to a wallet is often spam, a token that copies the USDC name with Cyrillic letters and whose logs name the USDC contract as sender.

## A declared self-test that is not in the file

On 2 November holistis put a test of its own on Base mainnet and said so on [erc-8004-contracts#99](https://github.com/erc-8004/erc-8004-contracts/issues/99): registration 1150884, a payment of 0.001 USDC from the rater to the registration's owner by a signed authorisation in block 53,415,204, and the rating fourteen blocks later, tagged `x402:paid-delivery`. The payer, the seller and the agent are theirs.

The payment is on the chain; we read it again from an archive node on 1 December at 17:56 UTC. It is not in this file, because the file counts payments that our ledger holds, and the ledger reads incoming payments for ranked wallets. That registration is not ranked, so its income is not read. It is a plain example of the second line below.

## How it was checked

1. Two runs of the generator, at 17:46 and 17:48 UTC, gave byte-identical files.
2. The three new rows were read from a public Base node at the block of each payment: for all three, `ownerOf(token)` at that block is the address that was paid.

       node fixtures/check-owner-at-payment.mjs fixtures/erc8004-grounded-v2-owner-check-2026-12-01.json

3. `node fixtures/check-fixture.mjs fixtures/erc8004-base-grounded-feedback-v2-2026-12-01.csv` recounts the figures above from the file, checks every row, and checks `agent_raters`, `agent_largest_rater_share` and `raters_sharing_first_funder` against its own recount.
4. The first-funder readings are in `erc8004-raters-first-funder-2026-12-01.json`, made by `erc8004-raters-first-funder.mjs`; `add-rater-columns.mjs` joins them to the file.

## What the file does not say

- That a rating which follows a payment is honest or independent. One operator can pay its own agent and rate it, and chain data does not show who controls an address.
- That a rating without a payment is fake. The rater may have paid by a route we do not read, or have paid an identity whose income we do not read.
- One gap, as before: we do not hold the history of a declared agent wallet, so such a wallet counts from the mint on, also when it was declared later. One row of this file is of that kind.

Licence: CC BY 4.0. Cite as: Agentic Finance Graph, *Accounting specification for machine money* (2026), fixture of 1 December 2026.
