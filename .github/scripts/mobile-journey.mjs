import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:http'

// Show an outage on first launch, then recover on the next normal poll.
let down = true
const server = createServer((request, response) => {
  if (request.url !== '/health') {
    response.writeHead(404).end()
    return
  }
  response.writeHead(down ? 503 : 200, { 'Content-Type': 'application/json' })
  response.end(JSON.stringify({ status: down ? 'down' : 'ok' }))
  down = false
})

server.listen(Number(process.env['CONFORMANCE_PORT']), '127.0.0.1')
await once(server, 'listening')
try {
  const child = spawn(
    'maestro',
    ['test', '.github/scripts/mobile-journey.yaml'],
    {
      stdio: 'inherit',
    }
  )
  const [code] = await once(child, 'close')
  process.exitCode = code ?? 1
} finally {
  server.close()
}
