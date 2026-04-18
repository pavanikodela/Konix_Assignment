export const INITIAL_CAPITAL_GAINS = {
  stcg: { profits: 100, losses: 500 },
  ltcg: { profits: 1200, losses: 100 },
};

export const calculateNetGains = (capitalGains) => {
  const netSTCG = capitalGains.stcg.profits - capitalGains.stcg.losses;
  const netLTCG = capitalGains.ltcg.profits - capitalGains.ltcg.losses;
  const realisedCapitalGains = netSTCG + netLTCG;

  return {
    netSTCG,
    netLTCG,
    realisedCapitalGains,
  };
};

export const calculateAfterHarvesting = (baseGains, selectedHoldings) => {
  const updated = {
    stcg: { ...baseGains.stcg },
    ltcg: { ...baseGains.ltcg },
  };

  selectedHoldings.forEach((coin) => {
    const stcgGain = Number(coin?.stcg?.gain ?? 0);
    const ltcgGain = Number(coin?.ltcg?.gain ?? 0);

    if (stcgGain >= 0) {
      updated.stcg.profits += stcgGain;
    } else {
      updated.stcg.losses += Math.abs(stcgGain);
    }

    if (ltcgGain >= 0) {
      updated.ltcg.profits += ltcgGain;
    } else {
      updated.ltcg.losses += Math.abs(ltcgGain);
    }
  });

  return updated;
};

export const formatMoney = (value) => {
  const num = Number(value ?? 0);
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(num);
};

export const formatSignedMoney = (value) => {
  const num = Number(value ?? 0);
  const abs = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(Math.abs(num));

  if (num > 0) return `+ $${abs}`;
  if (num < 0) return `- $${abs}`;
  return `$${abs}`;
};