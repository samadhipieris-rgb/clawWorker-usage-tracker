// CTD-2: /api/cost-export endpoint
function validateExportRequest(req) {
  const errors = [];
  if (!req.tenantId) errors.push('tenantId is required');
  if (!req.from || !req.to) errors.push('date range (from, to) is required');
  if (req.from && req.to && new Date(req.from) > new Date(req.to)) {
    errors.push('from must be before to');
  }
  return errors;
}

function toCSV(rows) {
  const header = 'date,tenant,amount,currency';
  const body = rows.map(r => [r.date, r.tenant, r.amount, r.currency].join(','));
  return [header, ...body].join('\n');
}

function handleExport(req, data) {
  const errors = validateExportRequest(req);
  if (errors.length) return { status: 400, body: { errors } };
  return { status: 200, body: toCSV(data) };
}

module.exports = { validateExportRequest, toCSV, handleExport };
