// Core cost aggregation engine
// CTD-1: multi-currency rollups + prorated billing

const FX = { USD: 1, EUR: 1.08, GBP: 1.27 };

function normalize(amount, currency) {
  const rate = FX[currency];
  if (!rate) throw new Error('Unknown currency: ' + currency);
  return amount * rate;
}

function prorate(amount, daysActive, daysInMonth) {
  return amount * (daysActive / daysInMonth);
}

function aggregateMonthly(records, opts) {
  opts = opts || {};
  const daysInMonth = opts.daysInMonth || 30;
  let total = 0;
  for (const r of records) {
    let value = normalize(r.amount, r.currency || 'USD');
    if (r.daysActive != null) {
      value = prorate(value, r.daysActive, daysInMonth);
    }
    total += value;
  }
  return Math.round(total * 100) / 100;
}

module.exports = { normalize, prorate, aggregateMonthly };
