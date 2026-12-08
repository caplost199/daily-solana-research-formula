// The Daily Solana Research Formula — writes one daily research workflow formula.
// Deterministic: no dependencies, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "Daily 06:00 UTC: 1) Ingest CoinGecko + Binance SOL price/funding, Helius RPC on-chain (new wallets >2x 30d avg, DEX volume via Birdeye), Santiment social volume. 2) Score each: 1h move >3%, funding <-0.05% or >+0.10%, DEX volume >2x 7d median, whale tx >$500k. 3) GPT-5 ranks top 3 by confluence, drops <2 triggers as noise. 4) Alert via Telegram + PagerDuty; dedup key = signal+asset, 4h window, max 3/signal/day; log decisions + scores to Postgres. 5) Cache price 60s, batch RPC, LLM cap 20 calls/day; retry failed APIs 3x with backoff; stale data >15 min triggers DATA-STALE alert, never silent.";

const MIN = 1;
const MAX = 600;

function main(): void {
  if (FORMULA.length < MIN || FORMULA.length > MAX || FORMULA.trim().length === 0) {
    console.error(
      `Gate failed: entry is ${FORMULA.length} chars (must be ${MIN}-${MAX}, non-whitespace). Refusing to write.`,
    );
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const file = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(file, FORMULA, "utf8");
  console.log(`Wrote ${FORMULA.length} chars to ${file}`);
}

main();
