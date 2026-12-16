const markets = [
  "India",
  "MENA",
  "USA",
  "Europe",
];

export default function GlobalSignal({ expanded = false }) {
  const signal = (
    <section className={`global-signal${expanded ? " global-signal-expanded global-signal-pinned" : ""}`}>
      <div className="global-signal-intro">
        <p>Ccentrik Global</p>
        <h2>
          One workforce partner.
          <span> A global outlook.</span>
        </h2>
      </div>
      {expanded && (
        <p className="global-signal-copy">
          Connect talent requirements with business context across established
          and emerging markets.
        </p>
      )}
      <div className="global-market-list" aria-label="Markets supported">
        {markets.map((market, index) => (
          <span key={market} data-market-index={index}>{market}</span>
        ))}
      </div>
    </section>
  );

  if (!expanded) return signal;

  return (
    <div className="global-scroll-pin" data-scroll-pin="markets">
      {signal}
    </div>
  );
}
