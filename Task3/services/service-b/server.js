require('./tracing')

const express = require('express')

const app = express()
const port = 8080

app.get('/calculate', async (req, res) => {
  res.json({
    service: 'service-b',
    orderId: req.query.orderId,
    price: 12000,
    status: 'PRICE_CALCULATED'
  })
})

app.listen(port, () => {
  console.log(`service-b listening on ${port}`)
})
