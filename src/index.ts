import { Hono } from 'hono'
import { getConnInfo } from 'hono/vercel'

const app = new Hono()

app.get('/', (c) => {
  const ipinfo = getConnInfo(c)

  const res = {
    addressType: ipinfo.remote.addressType,
    address: ipinfo.remote.address || "N/A",
    port: ipinfo.remote.transport,
    transport: ipinfo.remote.transport
  }
  
  return c.json(res)
})

export default app
