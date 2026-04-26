const { NodeSDK } = require('@opentelemetry/sdk-node')
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http')
const { Resource } = require('@opentelemetry/resources')
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node')

const serviceName = process.env.OTEL_SERVICE_NAME || 'service-b'
const endpoint = process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://localhost:4318'

const sdk = new NodeSDK({
  resource: new Resource({
    'service.name': serviceName
  }),
  traceExporter: new OTLPTraceExporter({
    url: `${endpoint}/v1/traces`
  }),
  instrumentations: [getNodeAutoInstrumentations()]
})

sdk.start()

process.on('SIGTERM', () => {
  sdk.shutdown().finally(() => process.exit(0))
})
