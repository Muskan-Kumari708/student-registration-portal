import express from 'express'
import { closeDatabase, connectMongoDb } from './config/database.js'
import applicationRouter from './routes/applicationRoutes.js'

const app = express()
const port = Number(process.env.PORT) || 5000
const allowedOrigins = new Set([
  process.env.FRONTEND_ORIGIN,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter(Boolean))

app.use((request, response, next) => {
  const origin = request.headers.origin

  if (origin && allowedOrigins.has(origin)) {
    response.setHeader('Access-Control-Allow-Origin', origin)
    response.setHeader('Vary', 'Origin')
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  }

  if (request.method === 'OPTIONS') {
    return response.sendStatus(204)
  }

  next()
})

app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (request, response) => {
  response.json({ status: 'ok', service: 'BEU admissions API' })
})

app.use('/api/applications', applicationRouter)

app.use((request, response) => {
  response.status(404).json({ message: 'API route not found.' })
})

app.use((error, request, response, next) => {
  console.error(error)

  if (error instanceof SyntaxError && 'body' in error) {
    return response.status(400).json({ message: 'Request body must contain valid JSON.' })
  }

  return response.status(500).json({ message: 'Unexpected server error.' })
})

let server

connectMongoDb(process.env.MONGODB_URI || 'mongodb://localhost:27017/beu-admissions')
  .then(() => console.log('mongodb connected!'))
  .then(() => {
    server = app.listen(port, () => {
      console.log(`Admissions API listening on http://localhost:${port}`)
    })
  })
  .catch(async (error) => {
    console.error('MongoDB connection failed:', error.message)
    await closeDatabase()
    process.exit(1)
  })

async function shutDown() {
  if (!server) {
    await closeDatabase()
    process.exit(0)
  }

  server.close(async () => {
    await closeDatabase()
    process.exit(0)
  })
}

process.on('SIGINT', shutDown)
process.on('SIGTERM', shutDown)
