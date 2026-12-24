const catalog = require('../catalog.json')
module.exports = (req, res) => {
  const query = String(req.query.q || '').trim().toLowerCase()
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 50))
  const items = catalog.items.filter(item => JSON.stringify(item).toLowerCase().includes(query))
  res.status(200).json({...catalog, items: items.slice(0, limit), page: {total: items.length}})
}
