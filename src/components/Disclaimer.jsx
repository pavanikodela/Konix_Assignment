import { useState } from "react";

const DISCLAIMER_ITEMS = [
  "Tax-loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.",
  "Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.",
  "Price and market value data is fetched from CoinGecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.",
  "Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.",
  "Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.",
];

const Disclaimer = () => {
  const [open, setOpen] = useState(true);

  return (
    <section className="disclaimer-box" aria-label="Important notes and disclaimers">
      <button
        type="button"
        className="disclaimer-header"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span>ⓘ Important Notes &amp; Disclaimers</span>
        <span>{open ? "▴" : "▾"}</span>
      </button>

      {open && (
        <ul className="disclaimer-list">
          {DISCLAIMER_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Disclaimer;