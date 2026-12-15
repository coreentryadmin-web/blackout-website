// Live price ticker for the homepage banner.
// Crypto: CoinGecko (no key). NETWORK: DexScreener (no key).
// Stocks: Polygon/Massive snapshot, only if POLYGON_API_KEY (or MASSIVE_API_KEY) is set.

const CRYPTO = [
  { id: "bitcoin", symbol: "BTC" },
  { id: "ethereum", symbol: "ETH" },
  { id: "solana", symbol: "SOL" },
];
const NETWORK_ADDRESS = "8THZ69JP2ErZuHVj4G5rcwkFfsQafp5mQsaoQReApump";
const STOCKS = ["SPY", "QQQ", "NVDA", "TSLA", "AAPL"];
const CACHE_MS = 60_000;
const TIMEOUT_MS = 6_000;

let cache = { at: 0, data: null };
let inflight = null;

async function getJson(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { accept: "application/json" },
  });
  if (!res.ok) throw new Error(`${res.status} ${url.split("?")[0]}`);
  return res.json();
}

async function fetchCrypto() {
  const ids = CRYPTO.map((c) => c.id).join(",");
  const data = await getJson(
    `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`,
  );
  return CRYPTO.filter((c) => data[c.id]?.usd != null).map((c) => ({
    symbol: c.symbol,
    kind: "crypto",
    price: data[c.id].usd,
    change: data[c.id].usd_24h_change ?? null,
  }));
}

async function fetchNetwork() {
  const pairs = await getJson(`https://api.dexscreener.com/tokens/v1/solana/${NETWORK_ADDRESS}`);
  if (!Array.isArray(pairs) || pairs.length === 0) return [];
  const best = pairs.reduce((a, b) => ((b.liquidity?.usd ?? 0) > (a.liquidity?.usd ?? 0) ? b : a));
  const price = Number(best.priceUsd);
  if (!Number.isFinite(price)) return [];
  return [
    {
      symbol: "NETWORK",
      kind: "featured",
      price,
      change: best.priceChange?.h24 ?? null,
    },
  ];
}

async function fetchStocks() {
  const key = process.env.POLYGON_API_KEY || process.env.MASSIVE_API_KEY;
  if (!key) return [];
  const data = await getJson(
    `https://api.polygon.io/v2/snapshot/locale/us/markets/stocks/tickers?tickers=${STOCKS.join(",")}&apiKey=${key}`,
  );
  const byTicker = new Map((data.tickers ?? []).map((t) => [t.ticker, t]));
  return STOCKS.map((s) => byTicker.get(s))
    .filter(Boolean)
    .map((t) => ({
      symbol: t.ticker,
      kind: "stock",
      price: t.lastTrade?.p || t.day?.c || t.prevDay?.c,
      change: t.todaysChangePerc ?? null,
    }))
    .filter((q) => Number.isFinite(q.price) && q.price > 0);
}

async function refresh() {
  const results = await Promise.allSettled([fetchNetwork(), fetchStocks(), fetchCrypto()]);
  results.forEach((r) => {
    if (r.status === "rejected") console.warn("[ticker]", r.reason?.message ?? r.reason);
  });
  const quotes = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  if (quotes.length > 0 || !cache.data) cache = { at: Date.now(), data: { quotes, updatedAt: new Date().toISOString() } };
  return cache.data;
}

export async function getTicker() {
  if (cache.data && Date.now() - cache.at < CACHE_MS) return cache.data;
  if (!inflight) inflight = refresh().finally(() => (inflight = null));
  return inflight;
}
