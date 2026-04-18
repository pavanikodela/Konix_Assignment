import { calculateNetGains, formatMoney } from "../../utils/calculations";

const MetricRow = ({ label, shortTerm, longTerm, strong }) => (
  <div className={`metric-row ${strong ? "metric-row-strong" : ""}`}>
    <div className="metric-label">{label}</div>
    <div className="metric-value">{shortTerm}</div>
    <div className="metric-value">{longTerm}</div>
  </div>
);

const HarvestingCards = ({ preGains, afterGains }) => {
  const preTotals = calculateNetGains(preGains);
  const afterTotals = calculateNetGains(afterGains);

  const savings = Math.max(
    0,
    preTotals.realisedCapitalGains - afterTotals.realisedCapitalGains
  );

  return (
    <div className="cards-grid">
      <section className="harvest-card pre-card">
        <h2>Pre Harvesting</h2>

        <div className="card-columns">
          <div />
          <div className="card-head">Short-term</div>
          <div className="card-head">Long-term</div>

          <MetricRow
            label="Profits"
            shortTerm={`$ ${formatMoney(preGains.stcg.profits)}`}
            longTerm={`$ ${formatMoney(preGains.ltcg.profits)}`}
          />

          <MetricRow
            label="Losses"
            shortTerm={`- $ ${formatMoney(preGains.stcg.losses)}`}
            longTerm={`- $ ${formatMoney(preGains.ltcg.losses)}`}
          />

          <MetricRow
            label="Net Capital Gains"
            shortTerm={`$ ${formatMoney(preTotals.netSTCG)}`}
            longTerm={`$ ${formatMoney(preTotals.netLTCG)}`}
            strong
          />
        </div>

        <div className="realised-line">
          <span>Realised Capital Gains:</span>
          <strong>$ {formatMoney(preTotals.realisedCapitalGains)}</strong>
        </div>
      </section>

      <section className="harvest-card after-card">
        <h2>After Harvesting</h2>

        <div className="card-columns">
          <div />
          <div className="card-head">Short-term</div>
          <div className="card-head">Long-term</div>

          <MetricRow
            label="Profits"
            shortTerm={`$ ${formatMoney(afterGains.stcg.profits)}`}
            longTerm={`$ ${formatMoney(afterGains.ltcg.profits)}`}
          />

          <MetricRow
            label="Losses"
            shortTerm={`- $ ${formatMoney(afterGains.stcg.losses)}`}
            longTerm={`- $ ${formatMoney(afterGains.ltcg.losses)}`}
          />

          <MetricRow
            label="Net Capital Gains"
            shortTerm={`$ ${formatMoney(afterTotals.netSTCG)}`}
            longTerm={`$ ${formatMoney(afterTotals.netLTCG)}`}
            strong
          />
        </div>

        <div className="realised-line realised-line--after">
          <span>Effective Capital Gains:</span>
          <strong>$ {formatMoney(afterTotals.realisedCapitalGains)}</strong>
        </div>

        <div className="savings-line">
          🎉 You are going to save upto $ {formatMoney(savings)}
        </div>
      </section>
    </div>
  );
};

export default HarvestingCards;