import { useEffect, useMemo, useState } from "react";
import { getCapitalGains, getHoldings } from "../services/api";
import { calculateAfterHarvesting, INITIAL_CAPITAL_GAINS } from "../utils/calculations";
import Disclaimer from "../components/Disclaimer";
import HarvestingCards from "../components/cards/HarvestingCards";
import HoldingsTable from "../components/table/HoldingsTable";

const Dashboard = () => {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCoins, setSelectedCoins] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const holdingsData = await getHoldings();
      await getCapitalGains();

      setHoldings(holdingsData);
      setLoading(false);
    };

    fetchData();
  }, []);

  const toggleCoin = (coin) => {
    setSelectedCoins((prev) => {
      const key = `${coin.coin}-${coin.coinName}`;
      const exists = prev.some((item) => `${item.coin}-${item.coinName}` === key);

      if (exists) {
        return prev.filter((item) => `${item.coin}-${item.coinName}` !== key);
      }

      return [...prev, coin];
    });
  };

  const afterGains = useMemo(() => {
    return calculateAfterHarvesting(INITIAL_CAPITAL_GAINS, selectedCoins);
  }, [selectedCoins]);

  if (loading) {
    return (
      <div className="app-shell">
        <div className="loading-state">Loading...</div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img src="https://media.licdn.com/dms/image/v2/D560BAQHR5F6O73U8tA/company-logo_200_200/company-logo_200_200/0/1730576950669/getkoinx_logo?e=2147483647&v=beta&t=uhsBdrZkvmXT7ysdNH3cL5rSQKIS5LQsic0yKDgh5ZQ" alt="KoinX" className="brand-logo" />
          <sup className="brand-r">®</sup>
        </div>
      </header>

      <main className="page">
        <div className="title-row">
          <h1>Tax Harvesting</h1>
          <div className="how-wrapper">
  <a href="#notes" className="how-it-works">
    How it works?
  </a>

  <div className="how-tooltip">
    Lorem ipsum dolor sit amet consectetur. Euismod id posuere nibh semper
    mattis scelerisque tellus. Vel mattis diam dui morbi tellus dui consectetur.
    <a href="#notes" className="know-more">Know More</a>
  </div>
</div>
        </div>

        <div id="notes">
          <Disclaimer />
        </div>

        <HarvestingCards
          preGains={INITIAL_CAPITAL_GAINS}
          afterGains={afterGains}
        />

        <HoldingsTable
          holdings={holdings}
          selectedCoins={selectedCoins}
          onToggleCoin={toggleCoin}
        />
      </main>
    </div>
  );
};

export default Dashboard;