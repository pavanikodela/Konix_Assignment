const SummaryCards = ({ totals, selectedCoin }) => {
  return (
    <div className="cards-grid">
      <div className="card">
        <h2>Net STCG</h2>
        <p>{totals.netSTCG}</p>
      </div>

      <div className="card">
        <h2>Net LTCG</h2>
        <p>{totals.netLTCG}</p>
      </div>

      <div className="card">
        <h2>Realised Capital Gains</h2>
        <p>{totals.realizedCapitalGains}</p>
      </div>
    </div>
  );
};


export default SummaryCards