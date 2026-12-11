# Changelog

## 0.17.0 — 11 December 2026

473 definitions (6 new), re-exported verbatim at 22:29 UTC. No body hash differs from 0.16.0. 57 checks and the test vectors are unchanged. SPEC.md: one paragraph on the owners and spend permissions of smart wallets.

- **Who else can move money out of an agent's smart wallet** (11 Dec, register `cp-2026-12-11-session-permissions-measured`): `session.permissions.v1` and four series definitions, `session.owners.multi.v1`, `session.owners.manager.v1`, `session.permissions.inforce.v1` and `session.permissions.agents.v1`. Every wallet bound to an agent at L7 or above is asked on the chain whether it answers as a Coinbase Smart Wallet and how many owners it has; the events of Coinbase's spend-permission manager on Base give every permission in force. Not read: plain keys, other smart-wallet families, session signers kept in another module or at a wallet provider.
- **The Gate's named policies refuse a planted copy as payee** (11 Dec, register `cp-2026-12-11-gate-named-policies-refuse-planted-copies`): `gate.refuse.planted.v1`. The five named policies name `planted_lookalike` and `planted_code`: log under `log-only`, block under the other four. Each body has a new SHA-256; the earlier bodies stay public under theirs, and receipts issued before verify as before.
- **Dated notes** on `controller.kind.v1` (wallet types were read again from the chain on 11 Dec; register `cp-2026-12-11-wallet-types-read-again-from-the-chain`), on `payee.facts.v5` (the named policies act on facts 11 and 12) and on `rep.grounded.v2` (the reading for one agent has its own route). Their texts are unchanged.

## 0.16.0 — 11 December 2026

467 definitions (15 new), re-exported verbatim at 15:10 UTC. No body hash differs from 0.15.0. 57 checks (2 new); test vectors unchanged. SPEC.md: one paragraph on the planted-copy read beyond agent wallets, the count of checks, and its version.

- **Income leaves out the proceeds of a wallet's own exchange** (11 Dec, register `cp-2026-12-11-income-leaves-out-own-swap-proceeds`): `income.excluded.ownswap.v1` and nine `income.*.v3` definitions. Stablecoin a wallet received for an asset it gave in the same transaction is not income. The 30-day figures switched at 14:51 UTC. In one snapshot at 14:55 UTC: $4,511,960 under version 2 is $3,843,839 under version 3 plus $668,122 left out (4,329 transfers into the wallets of 838 agents). The amount left out and the amount not read yet are series of their own. The all-time figures and the composition stay under version 2 until the older history is read. The rule was written down before it was run; its forecast of the amount ($100,000 to $320,000) was wrong.
- **The planted-copy read beyond agent wallets** (11 Dec, register `cp-2026-12-11-planted-list-reads-beyond-agent-wallets`): `poison.watch.extra.v2`, `poison.extra.events.24h.v1`, `poison.extra.targeted.7d.v1`. The pay-to addresses of listed x402 sellers that received 10 USD or more, at most three addresses each sends its money on to, and collecting addresses are read by the public rule: 179 wallets, 55,116 planted transfers, 3,814 more addresses on the list behind the address check. The answer never says on whose wallet a copy was planted.
- **Copies follow the money, week by week** (11 Dec): `poison.copy_after_payment.by_size.v1`, sixteen weekly series since June by the size of a wallet's first payment to an address. From one dollar on a copy follows within seven days about one time in ten, and the share does not rise further with size. Two of three forecasts written down beforehand were wrong; the definition says so.
- **The Gate receipt carries the caller's reference** (6 Dec): `gate.receipt.v4`. A check sent with `request_ref` gets a receipt whose signed text includes it; a check without it keeps the earlier versions byte for byte.
- **A reading beside a raised payment** (7 Dec): `detector.drain_pattern.reading.v1`, what the money around a payment the drain rule raises shows in our ledger (to the registration's owner, back to an earlier payer, passed through, a fleet's regular payer). The rule that raises a payment is unchanged.
- **Dated notes** on `payee.facts.v5` and `poison.events.24h.v3` (the wider read; their text and their figures about agent wallets are unchanged), `detector.drain_pattern.v7`, `detector.test_then_drain.v1`, `gate.receipt.v2` and `gate.receipt.v3`.
- **Three definitions of 0.15.0 are superseded since**, each naming its successor (`superseded_by`) and its last day (`valid_until`): `income.usd.30d.v2`, `income.actors.30d.v2` and `income.netflow.30d.v2`. They stay published.
- **checks/checks.json** says, for each of the 57 checks, what it tests, its dimension, severity and weight. New: `outside_counter_frozen` (a counter read from an outside source that has not moved for seven days) and `series_not_archived` (a listed series missing from the archive list). The file no longer carries the query text, table names and thresholds of our own database, which releases up to 0.15.0 included.

## 0.15.0 — 5 December 2026

452 definitions (14 new), re-exported verbatim at 13:08 UTC; checks and test vectors unchanged. No body hash differs from 0.14.0. SPEC.md is unchanged apart from its version.

- **The record of signed USDC payments on Base** (5 Dec). Every EIP-3009 authorisation of Base USDC is read each hour and folded into daily tables kept for 30 days; the record began on 3 December 2026. Four free answers read it: `seller.facts.v1` (who an address is as a public directory of x402 services lists it, and what it is usually paid, to the millionth of a dollar), `payer.x402.record.v1` (what a paying wallet did in signed payments, and what it holds now), `token.check.v1` (a token we list by address, or one named like it) and `receipt.check.v1` (what our ledger holds about one transaction).
- **Is this the address of the site you are buying from** (5 Dec): `seller.host.v1`. Whether the directory lists a pay-to address for a given site, for another site of the same domain, for another site, or not at all. In x402 the server names the address to pay; this is a fixed comparison with a list the server does not control, after the finding of arXiv 2612.03456 that the agent-payment set-ups it studied do not bind the payee.
- **Three checks at 0.2 cents** (5 Dec), from the same record: `seller.payers.v1` (the wallets that paid an address, largest first), `seller.days.v1` (an address day by day, with the usual price of each day and the days it changed) and `wallet.sellers.v1` (every seller one wallet paid).
- **Transfers into listed x402 sellers, one calendar month** (5 Dec): `x402.seller.inflow.month.v1`, for a closed month and one chain: count, dollars, sellers that received one, and sending wallets.
- **Payee facts v4 and v5** (4 Dec). `payee.facts.v4` adds whether the address itself is a planted copy, and the look-alike check for any wallet as payer. `payee.facts.v5`, the same day: an address in real use is not read as a copy, and a copy planted by a tiny transfer counts. `payee.facts.v3` and `payee.facts.v4` are superseded (`valid_until` 4 December 2026) and stay published.
- **Planted addresses as licence files** (5 Dec): `feed.planted.hashes.v1` (a signed file of hashes, one for every address the free address check answers as planted) and `feed.planted.labelled.v1` (the same addresses in clear, with what was measured about each).
- **Arc** (5 Dec): `arc.agents.closed_day.v1`, registrations on Arc and the holders of a registration that sent USDC on one closed day.
- **Dated notes.** `poison.tiny.24h.v1`: the reading of 5 November to 3 December from the chain ended; the period holds 3,595 tiny transfers from 843 look-alike addresses to 329 agent wallets. `reg.chains.upperbound.v2`: 44 chains are probed since 4 December. `pay.builder.attribution.v2`: Base's documentation says writing Builder Codes into the on-chain registry is paused. Notes on `gate.receipt.v2`, `gate.receipt.v3`, `behaviour.out_of_character.v3` and `behaviour.out_of_character.v6` say which definitions a Gate receipt names since 4 December.

## 0.14.0 — 3 December 2026

438 definitions (7 new), re-exported verbatim at 16:08 UTC; checks and test vectors unchanged. No body hash differs from 0.13.0. SPEC.md describes address poisoning under version 3.

- **One rule for planted look-alikes** (3 Dec, register `cp-2026-12-03-one-rule-for-planted-lookalikes`): `poison.events.24h.v3`, `poison.targeted.7d.v3` and `poison.targeted.share.7d.v3`. For every kind of plant the named address holds no contract code, and the transaction is not the wallet's own act. The rule was written down with its forecasts before it was run. It takes 4 of 123,436 stored transfers out of the count, three wallets' own swaps in November.
- **Which payments are copied** (3 Dec): `poison.followed.bysize.v1`, the share of USDC payments after which a fake-symbol copy of the paid address comes into the same wallet within 20 minutes, by size of the payment. The step is at one dollar: 7 of 3,278 payments between 99 cents and one dollar, 348 of 9,266 at exactly one dollar.
- **An arrival on another chain answers one payment** (2 Dec): `detector.drain_pattern.v7`. When a payment left Base through a bridge, one arrival at the payer's own address stands for one payment, between 90% and 105% of its value; version 6 added arrivals up.
- **Collector shape** (2 Dec): `shape.collector.v1`, an address that several agent wallets paid once before they went silent. A shape to look at, never a finding about the address.
- **Registrations on other chains** (1 Dec): `xchain.registration.holder.now.v1`, whether an address holds registration N on BNB Chain, Ethereum, OP Mainnet, Arbitrum or Polygon.
- **Dated notes.** `poison.tiny.24h.v1`: from 5 November to 3 December the hourly read covered about six minutes of each hour (register `cp-2026-12-03-tiny-transfers-whole-hour`). Further notes on `address.facts.v1`, `behaviour.out_of_character.v6`, the three `poison.copy_lag` definitions, `poison.losses.v2`, `poison.loss.usd.v2`, `poison.loss.wallets.v2` and `treasury.usd.total.v3`.
- **Four definitions of 0.13.0 are superseded since**, each naming its successor (`superseded_by`) and its last day (`valid_until`): `detector.drain_pattern.v6`, `poison.events.24h.v2`, `poison.targeted.7d.v2` and `poison.targeted.share.7d.v2`. They stay published.
- **README.md** cites the current version; it still said 0.9.

## 0.13.0 — 1 December 2026

431 definitions (10 new), re-exported verbatim at 18:09 UTC; checks and test vectors unchanged. No body hash differs from 0.12.0.

- **x402 on Base, read by route** (1 Dec): `x402.base.routes.v1`. Every USDC payment on Base made by an EIP-3009 authorisation in a day, sorted by the sender of its transaction. Published for 26 to 30 November at <https://agenticfinancegraph.com/x402-on-base-by-route>.
- **Token burns are not settlements** (1 Dec, register `cp-2026-12-01-x402-burn-addresses-are-not-sellers`): `x402.settle.submitter.v5` leaves out transfers into the zero address and the dead address, which a public index of x402 services lists as payees. `x402.settle.oversize.v1` carries a dated note.
- **The facilitator lists read again** (1 Dec, register `cp-2026-12-01-x402-facilitator-list-refreshed`): `x402.base.facilitated.share.24h.v2`, the share of EIP-3009 settlement transactions on Base sent by an address on the public x402 facilitator lists, against a dated snapshot of those lists.
- **Is this address registration N's wallet now** (30 Nov): `registration.wallet.now.v1`. For a Base registration and an address: whether the address has an open binding to the registration, and of which kind.
- **Drain-shaped payments, read from their own transaction** (27 and 30 Nov): `detector.drain_pattern.v5` gives a token we do not price a price at the block's time before the test, and `detector.drain_pattern.v6` compares exact values where v5 rounded to cents.
- **A tenth payee fact** (27 Nov): `payee.facts.v3` adds `shared_new_destination`, whether several agents with different owners each made a large first payment into the address while it was new. Gate receipts name v3 since 27 November, 08:00 UTC (dated notes on `gate.receipt.v2` and `gate.receipt.v3`).
- **Decoys, published keys and imitated addresses** (29 Nov): `canary.trigger.v2` (a planted decoy was touched, or money left a planted address), `wallet.key.public.v1` (an address whose private key is published, such as the default development accounts of common tools) and `address.imitations.v1` (the look-alikes planted against a paid address).
- **A dated note on `poison.copy_lag.pairs.v1`** (27 Nov): from that day a campaign plants fake-symbol tokens within seconds of the payment they copy.
- **Five definitions of 0.12.0 are superseded since**, each naming its successor (`superseded_by`) and its last day (`valid_until`): `canary.trigger.v1`, `detector.drain_pattern.v4`, `payee.facts.v2`, `x402.base.facilitated.share.24h.v1` and `x402.settle.submitter.v4`. They stay published.

## Fixture of 1 December 2026 (no release)

- **`fixtures/erc8004-base-grounded-feedback-v2-2026-12-01.csv`: the monthly re-run under rule v2.** 861 of 644,835 feedback entries on Base follow a payment from the rater (0.134%), from 45 raters on 113 agents; 858 of them are the entries of the 16 November file and three are new. Notes: `fixtures/erc8004-base-grounded-feedback-v2-2026-12-01.md`.
- **Four descriptive columns**, as said on erc-8004-contracts#99 on 3 November: `agent_raters`, `agent_largest_rater_share`, `rater_first_funder` and `raters_sharing_first_funder`. `fixtures/add-rater-columns.mjs` adds them from the readings in `fixtures/erc8004-raters-first-funder-2026-12-01.json`. The count rule does not use them.
- **A fixed pick for the rail column.** A payment between two agents is in the ledger twice, as the payer's payment and as the recipient's income, and the database chose between the two. Now the `x402` reading is taken first, then the lower event id: 813 / 48 in this file, and 810 / 48 at the 16 November cutoff where that file says 834 / 24. The count of entries does not depend on it.
- **`fixtures/check-fixture.mjs`** also prints the largest rater's share, the three largest raters' share and the agents with one rater for every fixture, and checks the new columns against its own recount when a file has them. `fixtures/erc8004-grounded-v2-owner-check-2026-12-01.json` holds the three new rows for `check-owner-at-payment.mjs`.

## 0.12.0 — 26 November 2026

421 definitions (41 new), re-exported verbatim at 22:58 UTC; checks and test vectors unchanged. SPEC.md describes own positions and left control under version 2.

- **A Gate policy the owner of a registration pins** (26 Nov): `gate.policy.pin.v1` and `gate.receipt.v3`. While a pin is in force, every Gate answer for the agent is at least as strict as the pinned policy's answer, whatever policy the caller asks with; the receipt names the pin and both decisions.
- **Copy lag counted once per wallet and copied address, by kind** (26 Nov): `poison.copy_lag.pairs.v1`. Look-alike tokens arrive minutes after the payment they copy and fake-symbol tokens about a day after it; dated notes on `poison.copy_lag.median.v1` and `poison.copy_lag.median.bykind.v1`, which keep being published.

- **Income leaves out money sent back to its payer** (26 Nov, register `cp-2026-11-26-income-leaves-out-loop-receipts`): `income.excluded.loopreceipt.v1` and version 2 of the seven income figures and of the income composition (`income.usd.total.v2`, `income.usd.30d.v2`, `income.events.v2`, `income.actors.v2`, `income.actors.30d.v2`, `income.payers.v2`, `income.netflow.30d.v2`, `income.composition.v2`). The amount left out is a figure of its own, so each earlier figure is the new one plus that amount.
- **Holdings** (24 and 25 Nov): `treasury.usd.total.v2` sums every ranked wallet's newest reading; `treasury.usd.total.v3` values only tokens on a published list, by address, with Aave debt subtracted. The four shares follow in versions 2 and 3; `treasury.wallets.summed.v1` is the count of wallets in the sum.
- **Own positions** (23 Nov): `pay.usd.ownpositions.v2` and `pay.usd.leftcontrol.v2`, a supply booked in the payer's name without a claim token counts as the payer's own position.
- **The Gate**: `gate.context.v2` (17 Nov, what the Gate let through for the same caller counts until the ledger holds it), `gate.receipt.v1` (13 Nov) and `gate.receipt.v2` (24 Nov, the policy named by the SHA-256 of all its limits).
- **The Watch, the Pass, drains**: `behaviour.out_of_character.v6` (25 Nov, a wallet's own move reads none), `agent.pass.v3` and `agent.pass.portable.v2` (17 Nov), `detector.drain_pattern.v3` (15 Nov) and `v4` (17 Nov).
- **Also new**: `agent.books.v1` (signed statements of one agent's payments and receipts), `anchor.v2`, `mcp.tools.pin.v1`, `payers.set.v2`, `rep.grounded.v2` and `rep.grounded.share.v2` (the paid address must have been the rated identity's at the time of the payment), `rank.tail.v1`, `escrow.circulation.v1`.
- **23 definitions of 0.11.3 are superseded since**, each naming its successor (`superseded_by`) and its last day (`valid_until`); six of them also carry `status: superseded`. They stay published.
- **Five body hashes differ from 0.11.3, and one more changed between releases.** `body_sha256` covers a definition's body without its status fields (`status`, `superseded_by`, `valid_until`). The field `in_use` (the dates a superseded definition was in force) is not one of them, and it was added to four published definitions when they were superseded, so their hash changed: `detector.drain_pattern.v2` (15 Nov) from `297579322762f80e26d39bd0ce193a76e326fa64d6c7bc9c0b27f079e983b488` to `32e9f4eec20c04f7ada6dd0bba85cc2ce0c4e89d6ceaf0d61d1f3f329e2dc258`; `payers.set.v1` (16 Nov) from `6a4fc549f9aee3451dc83ef5241a26eccddd9e1326c5ea2b8c9f818c8da285dc` to `b4bfebd8008ca71476726b7f51ee7024e7aaeded772e325f2f52e1d12fb6d775`; `rep.grounded.share.v1` (16 Nov) from `799be75c53249c1846dd9760d7f0f66c1e531c9b615a88aab7698874c0b4ef97` to `d9d0d9dc254342f98390fb13a4733a364cacb4889444afdce6beff3250f02263`; `rep.grounded.v1` (16 Nov) from `2a24ccc51f3620a26ebf7570b6884f02e08752efc7d98f4ebc9c1e5caa66be6d` to `f4c3d1a376bc43f8ac72cafbd1f57b8b4d41ebcfc6e1a1aa97370a95bf2a2ae4`. Without `in_use` each hashes exactly as in 0.11.3. `detector.drain_pattern.v3`, published on 15 Nov, gained `in_use` on 17 Nov: `955bab6515145c971368d97c553fb78b6f526ad4174fc7ad83e7a98633483c2e` before, `d1ee5cb40ec3bd0d322309e05221562a9bdbbff3ef6bb59bc508ea9aae0ff521` since. And `usage.origin.v1`: one sentence of `does_not_assert` was corrected on 15 Nov (our own site check makes 41 requests every 15 minutes since that day, 21 before; the text had said 24 routes), with a dated revision; hash `8dcfba4cd0f8164fd2086d988b2c84451d5a6a944121898454c89fc2506b471d` before, `e11ee305e6e4c48c34687f59941ccc00326b42b30f35be02a1b6dcd517e37d8f` since. No figure was computed differently because of any of these six. From this release on, nothing is added to the body of a published definition: anything said later goes into its dated `revisions`.

## Fixture of 16 November 2026 (no release)

- **`fixtures/erc8004-base-grounded-feedback-v2-2026-11-16.csv`: feedback that follows a payment, under rule v2.** The paid address must have been the rated identity's address at the time of the payment (`rep.grounded.share.v2`). 858 of 638,946 entries (0.134%) at the cutoff of 16 November, 07:00 UTC. The files of 14 October, 20 October and 1 November were built under rule v1 and stay as published.
- **Found by an outside reader.** nablaz-sdk re-ran the 20 October file row by row and reported 122 of its 816 rows as grounded on a payment that came before the identity. Under v2 the same file keeps 694 rows, 688 with the same payment and 6 with another: the reader's own counts.
- **`fixtures/check-owner-at-payment.mjs`** reads the owner of an identity at the block of a payment from a public Base node; `fixtures/erc8004-grounded-v2-owner-check-2026-11-16.json` holds the 40 rows it was run on (40 agree).

## 0.11.3 — 8 November 2026

380 definitions (4 new), re-exported verbatim at 07:27 UTC; checks and test vectors unchanged.

- **`address.facts.v1`:** every Base address that registered agents paid, with code type and EIP-7702 implementation, label, agents and USD that paid it, agent-wallet and x402-seller flags, poisoning look-alike and issuer-freeze flags, served at `/api/address-facts`. Facts, not a score.
- **`pay.composition.by_binding.v1`:** counted spending by how the paying wallet is tied to the agent. On 8 November at 07:10 UTC, 99.4% came from the wallet holding the registration NFT, 0.6% from minting accounts bound as second wallets, and $554.70 from wallets the registrations declare as their own.
- **`poison.copy_lag.median.bykind.v1`:** copy lag of poisoning plants by kind. Median for payments 1 to 14 days old: fake-symbol about 21.5 h, look-alike token about 24 h, zero-value under 8 minutes.
- **`sol.agents.listed_custody.v1`:** Solana registrations held by a marketplace custody account (listed for sale), left out of the owner figures. Revision on `sol.agents.registered.v1`, register entry `cp-2026-11-08-sol-listed-custody`.
- **Revisions:** `rank.survival.km.v1` (the 365-day keys are the Kaplan-Meier value at the 277-day follow-up). Register entry `cp-2026-11-07-wallet-code-backlog` (830,600 wallets' code read on 7 November).

## 0.11.2 — 7 November 2026

Test vectors only; no definition or check changed (spec 1.0 gap 13).

- **`test-vectors/classified-payments.json`: 36 real Base transfers in seven classes** (was 24 in four). New: `excluded_own_address` (to one of the agent's own addresses, `pay.excluded.ownaddress.v1`), `counted_bridged_back_to_payer` (a counted bridge leg whose money arrived at the paying wallet's own address on another chain, taken out of `pay.usd.leftcontrol.netbridge.v1`) and `counted_own_position_not_l7` (a counted deposit into the agent's own position, from an agent below L7: it does not earn L7 under `rank.l7plus.v2`). The file now names every class.
- **`excluded_pass_through` rows are routing hops only**: rows that are own-address transfers or loop returns, which are also flagged in our table, are no longer drawn into that class.

## 0.11.1 — 7 November 2026

376 definitions (1 new), re-exported verbatim at 11:39 UTC on 7 November 2026; checks and test vectors unchanged.

- **New definition:** `income.composition.v1`, counted agent income taken apart by sender in one pass (work escrow, vaults, lending, swap, bridge, other labelled, other agents' wallets, x402 sellers, unnamed), published every three hours with the income figures; the parts add up to the total. Nine USDC vaults were added to the label map from their verified contract names (register entry `cp-2026-11-07-labels`).

- **`scripts/check-spec.mjs` runs in CI** (spec 1.0 gaps 11, 12 and 16): every id cited in `SPEC.md` exists in `definitions.json`; a superseded id is cited only on a history line; the export's `count` matches its contents; the check count in `README.md` matches `checks.json`; and a warning, not a failure, when the export count differs from the live site.
- **`README.md`** states 55 checks, the number `checks.json` holds (it said 50).
- **`SPEC.md` section 2 states the definition schema** (spec 1.0 gaps 1, 3 and 7): an empty `excludes[]` means nothing is excluded by design; `assumptions`, `known_gaps`, `intended_use`, `not_intended_for` and `cost_to_fake` are optional; `chain_set` is CAIP-2 or one of a fixed vocabulary, and older bodies that say `Base` mean `eip155:8453`.

## 0.11 — 7 November 2026

375 definitions (5 new since 0.10.4), exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def) at 10:38 UTC; 55 data checks, unchanged; test vectors regenerated (24 transfers) under the current counting rules. No definition body or hash changed.

- **Correction: agent income had been read for 2,640 of 46,509 ranked wallets** (register entries `cp-2026-11-07-income-coverage` and `cp-2026-11-07-income-hop-rule`; dated revisions on the seven `income.*` definitions). The method text of `income.usd.total.v1` says every ranked wallet is re-read about twice a week; the reader took 60 wallets a run and the 50 newest transfers of each, so every income figure published before 7 November was a floor. From 7 November 10:28 UTC every ranked wallet's incoming USDC, USDT, EURC and DAI is read from the Transfer logs by recipient: history from the first Base registration to block 54,209,693, then the sweep's logs on every run. Income moved from $3,761,583.76 (07:57 UTC) to $57,759,142.00 (10:28 UTC), agents with income from 2,519 to 30,101. Checked two other ways: one work escrow's 6,048 payouts to bound wallets in the week of 30 October, read on chain, are all in the ledger now (it held 142), and 25 randomly chosen ranked wallets read through Alchemy's transfer index agree with the ledger to the cent (2,252 transfers). The figure is money received, not money earned: payments from other agents' wallets were 0.9% of it. Two rules were brought in line with the definitions: the hop test judges the agent's wallet, not the sender's, and a transfer from another wallet bound to the same agent is a self-transfer. Compare the income series from 8 November.
- **New definitions:**
  - `behaviour.out_of_character.v3` (supersedes v2 from 7 November 08:17 UTC): v2 without the delegated-payee reason when at least 100 registered agents paid the payee before the payment. Pre-registered before its first run (register entry `cp-2026-11-07-watch-v3`).
  - `agent.pass.portable.v1`: the Agent Pass of `agent.pass.v2`, unchanged in its eight checks, also issued as a JWT (EdDSA, key in `/.well-known/jwks.json`) and as a W3C Verifiable Credential in the JWT encoding (issuer `did:web:agenticfinancegraph.com`).
  - `wallet.7702.rate.v2` (supersedes v1): the delegated share over ranked agents' bound wallets, written only when at least 99% of them have been read. v1's base, every bound wallet whose code we had read, moved with our reading order (register entry `cp-2026-11-07-7702-rate-ranked`).
  - `approval.unlimited.usd.v2` (supersedes v1): each wallet's balance of a token counted once, however many spenders hold an unlimited approval on it (register entry `cp-2026-11-06-approvals-usd-once`).
  - `rank.shape.v1`: the shape of the whole rank, the share of ranked agents' counted payments held by the top 25, 100 and 1,000 agents, and bands.
- **Revisions:** `agent.pass.v2` and `behaviour.out_of_character.v2` (the Watch's switch to v3).

## 0.10.4 — 3 November 2026

Fixture addition only; no definition, check or test vector changed.

- **First funder of each rater in the 1 November grounded-feedback fixture** (`fixtures/erc8004-raters-first-funder-2026-11-03.json`, script `fixtures/erc8004-raters-first-funder.mjs`), read 3 November 2026 08:44 UTC with alchemy_getAssetTransfers: the earliest inbound ETH or stablecoin transfer (USDC, USDbC, USDT, DAI, EURC, WETH, by contract address) to each of the 23 raters. 7 raters share one first funder (0.1 USDC each, 22 February 2026; 123 of 840 rows); 3 share another (0.3 USDC each, 8 July 2026; 16 rows); no rater was first funded by an agent wallet it paid or by another rater. A shared first funder is a pattern, not a finding about any rater. Without the contract filter the earliest inbound transfer is often a spam token copying the USDC name.

## 0.10.3 — 2 November 2026

A correction, in status fields and revisions only; no definition body, hash or check changed.

- **`behaviour.out_of_character.v2` was not computed for every counted payment, as its status said.** From 16 October to 1 November the scoring worker scored 538,825 of 2,402,995 counted payments (22.4%), from 4,402 of 24,779 agents: each run took the 300 agents with the newest payments and moved past the rest. From 2 November a queue covers every unscored counted payment of the last 35 days, and the payments still waiting are published with the scores. Rates published so far describe the scored payments only. Register entry `cp-2026-11-02-watch-coverage`.
- **`agent.pass.v2`:** its assumption that every counted payment of the last 30 days was scored did not hold in that period; the two in-character checks were recorded as not checked, never as held.

## 0.10.2 — 2 November 2026

Fixture only; no definition, check or test vector changed.

- **Fixture re-run, 1 November 2026** (`fixtures/erc8004-base-grounded-feedback-2026-11-01.csv`, [notes](fixtures/erc8004-base-grounded-feedback-2026-11-01.md)): 840 of 631,230 feedback entries on Base follow a payment from the rater (0.133%; 23 raters, 75 agents, 189 payment transactions; rails `usdc_transfer` 837, `x402` 3, `x402-receipt-commitment` 0), same method as 14 and 20 October, which stay published. All 816 rows of 20 October are still in. Two-wallet layout at the agent level (ratings by agents whose minting account is bound by `binding.minter.v1`): 0 of 7,413 follow a router payment from the rating agent; 23 have one only after the rating.

## 0.10.1 — 1 November 2026

Status fields and revisions only; no definition body, hash or check changed. 370 definitions, re-exported verbatim at 12:21 UTC.

- **The security layer left shadow at 12:02 UTC** (register entry `cp-2026-11-01-security-layer-advisory`). `behaviour.out_of_character.v2` is advisory: scores are published as patterns for a human to read, nothing blocks and no incident opens from them. `canary.trigger.v1`: canaries are live, 25 per operator. The Gate answers in advisory mode; its default policy is still `log-only`, and the blocking policies are opt-in by name. Both definitions carry a dated revision, and their `body_sha256` values are unchanged (status fields are excluded from the hash).
- **Measured before the switch, in the revision of `behaviour.out_of_character.v2`:** the notable line spoke 10.2 times per agent-year across all scored history (0.8 in the evaluation, 0.55 without one payee address that 15,902 agents paid 1,149,361 times from 15 October). A version that discounts payees many agents share will be measured before it ships.

## 0.10 — 1 November 2026

370 definitions (7 new since 0.9), exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def); 55 data checks (5 new); test vectors regenerated under the current counting rules.

- **Counting correction:** `pay.usd.total.v3` with `pay.excluded.loopreturn.v1` (31 Oct 2026). Money an agent receives through a fee router from an address tied to no agent and sends back to that address or to one that funded it is no longer counted: 274 payments, $1,818,739.78 (register entry `cp-2026-10-31-loop-returns`). SPEC.md now cites v3 for the counted set.
- **On-chain anchoring:** `anchor.v1`. Once a day the newest signed statement-log head and sum-log head are committed on Base in a zero-value transaction from 0x11B9135be900fE8b40e486d7041b28f8c944B60b to itself; the first went out on 1 Nov 2026 (block 53,371,050). List: [/api/anchors](https://agenticfinancegraph.com/api/anchors).
- **Other new definitions:** `detector.delegate_change.v1`, `payee.facts.v2` (adds the delegate implementation name and its source), `reg.chains.upperbound.v2`, `usage.origin.v1` (requests our origin served, by route family and hour).
- **New checks (55):** `ops_job_failing`, `ops_job_near_limit`, `ops_guard_silent`, `ops_disk_low`, `offsite_box_filling`.
- **The October 2026 edition** of *State of Agent Money* is final: [page](https://agenticfinancegraph.com/state-of-agent-money-2026-10), edition file SHA-256 48ed658a2ec7748159794919dc6be1adcb586111fdfeed4ddc1fbc2b7c57f66e.

## 0.9 — 24 October 2026

363 definitions (5 new since 0.8), exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def); 50 data checks (5 new); test vectors unchanged.

- **New definitions:** `research.exclusion_sensitivity.v1` and `research.feedback_predicts_paying.v1` (the manifesto's two pre-registered questions, answered 23 Oct 2026); `x402.settle.submitter.v4` (every transfer found is counted, an even stride sample is read); `x402.settle.oversize.v1` (settlements at least 100× the seller's median, the on-chain shape of the x402 client SDKs' missing spend cap reported by V12 on 22 Oct 2026); `reg.chains.upperbound.v1` (the ERC-8004 registry read from public nodes on 40 EVM chains: highest agent id per chain, an upper bound on registrations, and the platform behind each wave).
- **New checks (50):** `payer_vs_logs` (stored payments against Transfer logs read straight from the chain for a sample of wallets), `offsite_backup_stale`, `sweep_lag`, `census_gap`, `payer_queue_age`.
- **Frozen links made two-way.** The 13 superseded ids that carried `superseded_by` without `valid_until` now carry it (`agent.pass.v1`, `behaviour.out_of_character.v1`, `cctp.*.v1`, `detector.*.v1`, `incident.open.v1`, `rank.l9.v3`, `xchain.bnb.sample.*`); the 14 successors that lacked a backward `supersedes` now carry it. Bodies are unchanged.
- **SPEC.md** now cites the current ids: the counted set is `pay.usd.total.v2` with the own-address exclusion (`pay.excluded.ownaddress.v1`, 21 Oct 2026) in the prose, L9 is `rank.l9.v4`, the check count is fifty, and the version string matches this file and `CITATION.cff`.
- **Alias:** the headline metric `observed_pay_usd_total` resolves to `pay.usd.total.v2`.
- **Correction, Q2 recompute script.** `fixtures/manifesto-answers-2026-10-23-q2-auc.mjs` read the agent table by column position, and the published CSV carries `token_id` as its second column, so since 23 Oct the script computed on the wrong columns (it printed AUC 0.248 for the 15 Sep cohort). It now reads columns by header name and reproduces the published figures exactly: 24,727 agents, 131 paid, AUC 0.4524 (0.4218–0.4866), 0.4227 with the ten included; 22 Sep cohort 0.5344 (0.4985–0.5722). The published figures were never wrong; the public way to recount them was.
- **CI:** the fixture recount ran over every CSV in `fixtures/`, so the manifesto-answers agent table (a different schema, added in 0.8) failed it on every push since 23 Oct. The recount now runs over the grounded-feedback fixtures only, and a second step recomputes the Q2 AUC from its own CSV.
- Open items for 1.0 are listed in the gap review of 24 Oct 2026 (empty `excludes` on 55 ids, voluntary fields, CAIP-2 normalisation, `cost_to_fake` on the rank ids, new test vectors, CI checks on cited ids).

## 0.8 — 21 October 2026

358 definitions (36 new since 0.7), exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def). The data checks (45) and the test vectors are unchanged.

- **The whole x402 rail on Base** (21 October 2026): `eip3009.base.auths.24h.v1`, `eip3009.base.usd.24h.v1`, `eip3009.base.payers.24h.v1` and `eip3009.base.agentpayers.24h.v1` read every `AuthorizationUsed` event of Base USDC, paired with its transfer, hourly; `x402.base.facilitated.share.24h.v1` estimates which of those transactions are x402 from a random sample checked against the public facilitator list. First full day, 24 hours to 21 October 07:48 UTC: 300,164 authorisations, $1.71M, 8,572 payers (653 of them registered agents' wallets), 85.3% of sampled transactions submitted by listed facilitators. Live at [/api/x402-rail](https://agenticfinancegraph.com/api/x402-rail).
- **`x402.settle.submitter.v3`** (21 October 2026): facilitators are also recognised from a dated snapshot of the public facilitator list, and named. Over the 20,000 stored settlements of 12 to 19 October: third_party 125 → 61; Coinbase 19,655, PayAI 128. v2 stays published, marked superseded.
- **`incident.live.v3`** (21 October 2026): a registration that changes owner within 24 hours of its mint (a platform handing a new registration to its holder) is logged as an info detection and is never a live incident. Of the 2,799 transfer detections ever logged, 2,786 were this shape; live incidents went from 1,924 to 0. v2 stays published, marked superseded.
- **The security layer, in shadow** (16 October 2026): `payee.facts.v1` (seven measured facts about an address before paying it), `behaviour.out_of_character.v1` and `.v2` (is a payment in character for this agent, with reasons), `agent.pass.v1` and `.v2` (a three-hour statement of eight checks), `agent.blast_radius.v1` (what a stolen key controls at one block) and `canary.trigger.v1`. Measured, never enforced.
- **Six measured layers** (13 October 2026, evening): `detector.test_then_drain.v1`; operator sets and sibling notices (`cluster.ratio.v1`, `fleet.sibling.v1`); a behaviour clock per ranked agent (`stability.run_length.v1`, `stability.heartbeat.v1`); the independence of a rank (`rank.independence.v1`, `rank.inflation.v1`, `rank.l9.v4`, `counterparty.botlike.v1`); how ranked agents end (`ladder.exit_incidence.v1`, `ladder.transition.v1`, `platform.sdr.v1`, `survival.landmark.v1`); a Merkle-sum tree over every counted payment (`sumlog.v1`); issuer freezes on Base (`issuer.freeze.v1`); who submits x402 settlements (`x402.settle.submitter.v1`); and the trace pack (`check.trace.v1`).

Also in 0.8:

- **Two-wallet agents and own-address netting** (21 October 2026): `binding.minter.v1` binds the account a registration was minted to when it keeps paying for the agent after the registration moved; `pay.usd.total.v2` and `pay.excluded.ownaddress.v1` net transfers to an agent's own addresses out of counted payments (4,061 transfers, $688.05 at the switch); `census.bound.wallets.v2`. Earlier versions stay published, marked superseded.
- **Fixture re-run, 20 October 2026** (`fixtures/erc8004-base-grounded-feedback-2026-10-20.csv`): 816 of 553,819 feedback entries on Base follow a payment from the rater (0.147%; 22 raters, 74 agents), same method as 14 October, which stays published. Adds a measured section on a layout the method cannot see: on Central City, each agent pays from the account its registration was minted to and rates from the account it was moved to; 0 of its 44,364 `starred` entries follow a router payment from the rating agent to the rated one (checked a second way on chain, with a positive control).
- **`x402.settle.submitter.v2`** (20 October 2026): an EIP-3009 authorisation submitted inside a batch (Multicall3 `aggregate3` and the like) now counts as an authorisation, read from the receipt's `AuthorizationUsed`. v1 stays published, marked superseded. Measured on the 20,000 stored settlements of 12 to 19 October: 128 of 173 "other" were batched authorisations; third_party 61 → 125. Context: [erc-8004/erc-8004-contracts#99](https://github.com/erc-8004/erc-8004-contracts/issues/99#issuecomment-6296802380).
- **Fixtures** (`fixtures/`): the first data set, ERC-8004 feedback on Base that follows a payment from the rater (14 October 2026, 728 rows, CC BY 4.0), with notes. Context: [erc-8004/erc-8004-contracts#99](https://github.com/erc-8004/erc-8004-contracts/issues/99).
- **`fixtures/check-fixture.mjs`**: recounts a fixture's published figures from its CSV and checks every row (payment before rating, Base CAIP-10 payee, known rail, positive amount). Exit code 1 on any failure.
- **Automatic checks** (`.github/workflows/check.yml`): on every push and pull request, the JSON files must parse, every fixture must recount and pass `check-fixture.mjs`, and every relative link in README, SPEC, CHANGELOG and CONTRIBUTING must resolve (`scripts/check-links.mjs`).

## 0.7 — 13 October 2026

322 definitions (12 new), exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def), and 45 data checks (2 new).

- **The liveness ladder, each rung as one test.** `rank.l7plus.v2`: a payment counts toward L7 only when it left the agent's control (not into its own lending or vault position, not to its own addresses, not a bridge leg that came back). `rank.l9.v3`: three independent counterparties (contract code, or paid by two or more agents). `rank.l8plus.v3` rests on the new L7. `probe.l5.endpoint_live.v2` reads up to 8 web endpoints in any order and counts a completed handshake; `probe.l6.protocol.v1` measures L6 (MCP, A2A or x402); `probe.hosted_sink.v2`. SPEC section 4 is rewritten to match. The earlier versions stay published, marked superseded.
- **Drain, wallet abandoned** (`drain.abandoned.v1`), published as candidates, never detections, and the exit pack that lists one agent's windows (`check.exit.v1`); see SPEC section 5.
- **Builder Codes in smart-wallet payments** (`pay.builder.attribution.v2`): the ERC-8021 suffix is also read inside a UserOperation's calldata, and schema 2 is decoded.
- **Native ETH out of agent wallets** (`eth.out.wallets.30d.v1`, `eth.out.usd.30d.v1`, `eth.out.checked.v1`), published on its own; counted spending is unchanged.
- **Two data checks**: `actor_rank_evidence_withdrawn` (a ranked agent whose payment evidence no longer meets its rank) and `actor_unmeasured_l6` (no agent sits at L6 without a measured handshake).

## 0.6 — 12 October 2026, night

310 definitions (22 new), exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def), and 43 data checks.

- **Address poisoning, rule v2** (`poison.events.24h.v2` and five more). A look-alike now also counts when it matches a payee on the first 3 and last 4 hex characters (Tsuchiya, Dong, Soska and Christin, USENIX Security 2025), measured against that paper first; see SPEC section 5. The v1 definitions are kept, superseded, each with a dated revision.
- **Who paid an agent** (`payers.set.v1`) and **payment-grounded feedback** (`rep.grounded.v1`, `rep.grounded.base.v1`, `rep.grounded.share.v1`). These are the reviewer filter ERC-8004's `getSummary` asks for. Counted per reviewer-agent pair: on 12 October 2026, 6 of 619 pairs were grounded.
- **Endpoint-domain verification** (`probe.domain.checked.v1`, `.verified.v1`, `.file.v1`, `.tophost.v1`). This is ERC-8004's optional `/.well-known/agent-registration.json` proof, read by the liveness sweep.
- **Incoming tiny transfers** (`poison.tiny.24h.v1`): the paper's third kind of plant, read hourly and published on its own.
- **Token approvals** (`approval.wallets.30d.v1`, `approval.unlimited.wallets.v1`, `approval.unlimited.usd.v1`, `approval.top_spender.share.v1`, `approval.plain.30d.v1`): what paying agent wallets approve, and the balances behind standing unlimited approvals.
- **L9 with independent counterparties** (`rank.l9.independent.v1`), published beside L9.
- **The statement log** (`agent.statement.log.v1`): RFC 6962, with signed tree heads and consistency proofs; see SPEC section 7a.
- **A data check for unexplained steps** in our own series (`unexplained_step`); see SPEC section 6. checks.json now lists all 43 checks.

## 0.5 — 12 October 2026

288 definitions, exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def), each now with a dated `revisions` list and `body_sha256` (the hash of the frozen body, status fields excluded):

- **`rank.l8plus.v2`, `rank.l9.v2`.** Since 27 September 2026 the L8 line has counted the four-stablecoin float (USDC, USDT, EURC at the day's rate, DAI), while `rank.l8plus.v1` still said USDC. v2 states the rule the counts follow; v1 stays published, superseded. The ladder table in SPEC.md follows.
- **`pay.composition.v1`**: the counted total taken apart in one pass, every payment in exactly one part (own positions, bridge, work escrow, swap, other labelled, agent-to-agent, x402 sellers, unnamed), so the parts add up to that pass's total.
- **`pay.usd.leftcontrol.netbridge.v1`**: left control minus the bridged money that reached the paying wallet's own address on another chain.
- **`cp.labelled.usd.share.v1`**: the labelled share by value, beside the existing share by count. The category definitions carry a dated revision: their base is the counted set.

Our own changes of coverage, method, labels and detector rules are now listed with dates at [/api/changepoints](https://agenticfinancegraph.com/api/changepoints). The data checks and the test vectors are unchanged.

## 0.4 — 11 October 2026

Four detector definitions (280 in all), exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def):

- **`detector.retry_storm.v2`** and **`detector.mint_burst.v2`** replace the calendar-hour rules. Both read runs with a peak: consecutive events never more than the window apart, reported when the densest window inside the run reaches the threshold, keyed on the hour the run starts. The hour-bucketed v1 rules under-counted storms four to one; the fault was found on synthetic data with known answers ([amlsim-agentic](https://github.com/AgenticFinanceGraph/amlsim-agentic)) and confirmed on the live ledger (10 storm detections reported, 45 in the ledger).
- **`detector.drain_pattern.v2`**: every drain detection carries the share of the wallet the payment took, read from the chain at the block before. Evidence beside the rule for a month, then a filter.
- **`detector.layering_fan.v1`**: one agent paying four or more others the same exact amount within days, the same-amount fan-out shape. A shape, never an incident.

The note on the x402 observed-value definition was corrected. The data checks and the test vectors are unchanged.

## 0.3 — 5 October 2026

Thirty-two new definitions (276 in all), exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def):

- **Agent statements** (`agent.statement.v1`, `agent.statement.root.v1`). For every agent at L7 or above, every three hours, a statement of one closed window: payments out split into spend, routing hops and payments whose receipt is not read yet (they must add up to the outflow), what left the agent's control, income in, open flags. Canonical JSON (keys sorted, numbers as decimal strings) hashed with keccak-256, each statement carrying the previous one's hash, and one Merkle root per window over keccak256(uint256(agentId) || statementHash), sorted-pair hashing, signed with Ed25519. Roots are published at /api/statements and not yet committed on chain.
- **Detector records** (`detector.score.v1`): per rule, fired, open, re-derived, held, withdrawn, next to address poisoning. A cell no stored record can fill is null.
- **Who paid an address** (`cp.payers.l7.v1`): counted payments into one receiving address, distinct paying agents at L7 or above, and the top payer's share. An address that only received routing hops is not a payee.
- **Spending by the day it was paid** (`pay.usd.by_day.v1`), **the address-poisoning watch** (`poison.*`, nine definitions), **Solana agents** (`sol.agents.*`, five) and **every BNB Smart Chain registration owner, receipt-checked** (`xchain.bnb.*`, fourteen).

The data checks and the test vectors are unchanged.

## 0.2 — 2 October 2026

Fourteen new definitions (244 in all), exported verbatim from [agenticfinancegraph.com/def](https://agenticfinancegraph.com/def):

- **Bridges, followed to the other side** (`bridge.follow.*`, seven definitions). A counted payment into a bridge is asked of the bridge's own public status record (Across, LI.FI, Relay, deBridge, Circle's attestation service for CCTP): which chain it reached, which address received it. `bridge.follow.back_to_payer.v1` follows a delivery one step further when a bridge hands it to a contract, by reading the delivery's receipt on the destination chain. Destination dollars are never added to a Base figure, and moving money is never called spending.
- **A correction: `cctp.exits.v2`, `cctp.exit.usd.v2`, `cctp.watched.v2`.** The v1 check matched Circle's messenger contracts and read zero. A CCTP burn moves the USDC to the TokenMinter, so v2 matches the minters too. The v1 definitions stay published, frozen, with `superseded_by` pointing to v2.
- **Who can sign for the counted money** (`controller.kind.v1`, `controller.read.v1`): counted dollars by the paying wallet's account type (contract account, plain key, EIP-7702 delegated), with the read coverage beside it. It says who can sign, not what any spending rule allows.
- **Registrations per chain from our own reads** (`census.registrations.bnb.v1`, `census.registrations.chain.v1`): the ERC-8004 registry numbers tokens from 0 on each chain, so the highest id minted plus one is the chain's registration count. Issuance, not agents.

The 37 data checks are unchanged. The test vectors are unchanged on purpose: stable examples are more useful to an implementation than fresh ones.

## 0.1 — 28 September 2026

First public draft: the partition of outflows (pre-registration, pass-through, counted), own positions and left control, the L0–L9 ladder, the drain shape, the 37 data checks, the reconciliation method, 230 definitions and 24 test vectors.
