require('./tracing')

const express = require('express')
const http = require('http')

const app = express()
const port = 8080
const serviceBUrl = process.env.SERVICE_B_URL || 'http://service-b:8080'

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, response => {
      let data = ''

      response.on('data', chunk => {
        data += chunk
      })

      response.on('end', () => {
        resolve(JSON.parse(data))
      })
    }).on('error', reject)
  })
}

app.get('/', async (req, res) => {
  const orderId = `order-${Date.now()}`
  const body = await getJson(`${serviceBUrl}/calculate?orderId=${orderId}`)

  res.json({
    service: 'service-a',
    orderId,
    message: 'order request processed',
    serviceB: body
  })
})

app.listen(port, () => {
  console.log(`service-a listening on ${port}`)
})
