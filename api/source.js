const source = require('../catalog-source.json')
module.exports = (req, res) => {
  const endpoint = 'https://' + req.headers.host + '/v1/plugins'
  res.status(200).json({...source, transport: {...source.transport, endpoint}})
}
