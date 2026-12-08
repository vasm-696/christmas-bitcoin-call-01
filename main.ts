// Christmas Day Bitcoin Call — writes the entry text to /output/entry.txt.
// The forecast is fixed at build time from Binance spot data checked on
// 2026-12-08: BTC near $46,980, down 42% from the 4 Nov 2026 close of
// $80,504, after a 3-5 Dec capitulation on 126k-131k BTC of daily volume.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "BTC trades near $46,980 on 8 Dec 2026 (Binance spot), down 42% from its 4 Nov close of $80,504. The fall was capitulation, not drift: volume hit 126,000-131,000 BTC a day on 3-5 Dec, six times November's ~20,000 norm, sweeping $40,833 on 5 Dec before a 10% bounce to $47,428 by 7 Dec. Selling that violent usually exhausts itself, but the chart is damaged: November's $59,000-$61,000 base is now resistance, and thin Christmas-week liquidity cuts both ways. Post-halving supply is only ~450 new BTC a day, so even stabilising spot ETF demand meets little new supply. This call assumes no fresh macro shock and ETF flows flattening, not surging. It is wrong if BTC closes a week under $40,833 or reclaims $61,000. Christmas Day 2026 close: $52,400 (range $44,000-$58,000). Confidence: 55%.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
