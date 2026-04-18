// Format numbers (avoid scientific notation + clean UI)
export const formatValue = (num) => {
  if (!num || Math.abs(num) < 0.0001) return "0";
  return Number(num).toFixed(4);
};

// Format currency
export const formatCurrency = (num) => {
  if (!num || Math.abs(num) < 0.01) return "$0.00";
  return `$${Number(num).toFixed(2)}`;
};