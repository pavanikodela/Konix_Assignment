import { useState } from "react";

// Formatting helpers
const formatValue = (num) => {
  if (!num || Math.abs(num) < 0.0001) return "0";
  return Number(num).toFixed(4);
};

const formatCurrency = (num) => {
  if (!num || Math.abs(num) < 0.01) return "$0.00";
  return `$${Number(num).toFixed(2)}`;
};

const formatFullCurrency = (num) => {
  if (!num) return "$0.00";
  return `$${Number(num).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const HoldingsTable = ({ holdings, selectedCoins, onToggleCoin }) => {
  const [showAll, setShowAll] = useState(false);
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  const isSelected = (coin) => {
    return selectedCoins.some(
      (c) => c.coin === coin.coin && c.coinName === coin.coinName
    );
  };

  const visibleData = showAll ? holdings : holdings.slice(0, 5);

  const sortedData = [...visibleData].sort((a, b) => {
    if (!sortField) return 0;

    const aValue = a[sortField]?.gain ?? 0;
    const bValue = b[sortField]?.gain ?? 0;

    return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <section className="table-card">
      <h2>Holdings</h2>

      <div className="table-scroll">
        <table className="holdings-table">
          <thead>
            <tr>
              <th style={{ width: "42px" }}></th>
              <th>Asset</th>
              <th>
                Holdings
                <div className="sub-text">Current Market Rate</div>
              </th>
              <th>Current Value</th>
              <th onClick={() => handleSort("stcg")} style={{ cursor: "pointer" }}>
                Short-term{" "}
                {sortField === "stcg" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
              </th>
              <th onClick={() => handleSort("ltcg")} style={{ cursor: "pointer" }}>
                Long-Term{" "}
                {sortField === "ltcg" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
              </th>
              <th>Amount to Sell</th>
            </tr>
          </thead>

          <tbody>
            {sortedData.map((coin, index) => {
              const selected = isSelected(coin);
              const stcgGain = coin?.stcg?.gain ?? 0;
              const ltcgGain = coin?.ltcg?.gain ?? 0;
              const totalValue = (coin.currentPrice ?? 0) * (coin.totalHolding ?? 0);

              return (
                <tr key={`${coin.coin}-${coin.coinName}-${index}`} className={selected ? "row-selected" : ""}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => onToggleCoin(coin)}
                    />
                  </td>

                  <td>
                    <div className="asset-cell">
                      <img src={coin.logo} alt={coin.coinName} />
                      <div>
                        <div className="asset-name">{coin.coinName}</div>
                        <div className="asset-symbol">{coin.coin}</div>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="primary-cell">
                      <div>
                        {formatValue(coin.totalHolding)} {coin.coin}
                      </div>
                      <div className="sub-text">
                        ${formatCurrency(coin.currentPrice).replace("$", "")}/{coin.coin}
                      </div>
                    </div>
                  </td>

                  <td className="value-cell">{formatCurrency(totalValue)}</td>

                  <td>
                    <div
                      className={stcgGain >= 0 ? "profit" : "loss"}
                      data-full={formatFullCurrency(stcgGain)}
                    >
                      {stcgGain >= 0 ? "+" : "-"}
                      {formatCurrency(Math.abs(stcgGain))}
                    </div>
                    <div className="sub-text">
                      {formatValue(coin.stcg?.balance)} {coin.coin}
                    </div>
                  </td>

                  <td>
                    <div
                      className={ltcgGain >= 0 ? "profit" : "loss"}
                      data-full={formatFullCurrency(ltcgGain)}
                    >
                      {ltcgGain >= 0 ? "+" : "-"}
                      {formatCurrency(Math.abs(ltcgGain))}
                    </div>
                    <div className="sub-text">
                      {formatValue(coin.ltcg?.balance)} {coin.coin}
                    </div>
                  </td>

                  <td>{selected ? `${formatValue(coin.totalHolding)} ${coin.coin}` : "-"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="view-all" onClick={() => setShowAll((prev) => !prev)}>
        {showAll ? "View less" : "View all"}
      </p>
    </section>
  );
};

export default HoldingsTable;