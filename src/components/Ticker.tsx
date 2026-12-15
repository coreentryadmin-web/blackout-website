import { useEffect, useState } from "react";

type Quote = {
  symbol: string;
  kind: "crypto" | "stock" | "featured";
  price: number;
  change: number | null;
};

type Item = { type: "quote"; quote: Quote } | { type: "word"; word: string };

const REFRESH_MS = 60_000;
const MIN_ITEMS_PER_GROUP = 22;

function formatPrice(price: number) {
  if (price >= 1000) return price.toLocaleString("en-US", { maximumFractionDigits: 0 });
  if (price >= 1) return price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return price.toPrecision(3).replace(/0+$/, "");
}

function formatChange(change: number) {
  return `${change >= 0 ? "▲" : "▼"} ${Math.abs(change).toFixed(2)}%`;
}

function buildGroup(quotes: Quote[], words: readonly string[]): Item[] {
  const base: Item[] = [];
  const max = Math.max(quotes.length, words.length);
  for (let i = 0; i < max; i++) {
    if (quotes[i]) base.push({ type: "quote", quote: quotes[i] });
    if (words[i]) base.push({ type: "word", word: words[i] });
  }
  if (base.length === 0) return base;
  const group: Item[] = [];
  while (group.length < MIN_ITEMS_PER_GROUP) group.push(...base);
  return group;
}

export function Ticker({ words }: { words: readonly string[] }) {
  const [quotes, setQuotes] = useState<Quote[]>([]);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/ticker", { headers: { accept: "application/json" } });
        if (!res.ok) return;
        const data = (await res.json()) as { quotes?: Quote[] };
        if (alive && Array.isArray(data.quotes)) setQuotes(data.quotes);
      } catch {
        /* keep last good quotes */
      }
    };
    load();
    const id = window.setInterval(load, REFRESH_MS);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);

  const group = buildGroup(quotes, words);
  if (group.length === 0) return null;
  const duration = `${Math.max(40, group.length * 2.4)}s`;

  return (
    <div className="ticker" role="region" aria-label="Market ticker">
      <div className="ticker__track" style={{ animationDuration: duration }}>
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy} aria-hidden={copy === 1}>
            {group.map((item, i) =>
              item.type === "quote" ? (
                <span
                  key={`${copy}-${i}`}
                  className={`ticker__quote ticker__quote--${item.quote.kind}`}
                >
                  <span className="ticker__symbol">
                    {item.quote.kind === "featured" ? `$${item.quote.symbol}` : item.quote.symbol}
                  </span>
                  {item.quote.kind === "featured" ? <span className="ticker__badge">DEV</span> : null}
                  <span className="ticker__price">${formatPrice(item.quote.price)}</span>
                  {item.quote.change != null ? (
                    <span className={item.quote.change >= 0 ? "ticker__up" : "ticker__down"}>
                      {formatChange(item.quote.change)}
                    </span>
                  ) : null}
                </span>
              ) : (
                <span key={`${copy}-${i}`} className="ticker__word">
                  {item.word}
                </span>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function WordScroll({ words, reverse = false }: { words: readonly string[]; reverse?: boolean }) {
  if (words.length === 0) return null;
  const group: string[] = [];
  while (group.length < MIN_ITEMS_PER_GROUP) group.push(...words);
  return (
    <div className={`ticker ticker--words${reverse ? " ticker--reverse" : ""}`} aria-hidden>
      <div className="ticker__track" style={{ animationDuration: `${Math.max(40, group.length * 2.4)}s` }}>
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {group.map((word, i) => (
              <span key={`${copy}-${i}`} className="ticker__word ticker__word--big">
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
