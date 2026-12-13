import { z } from "zod"

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d:00$/).transform(value => value.slice(0, 5))
const schedule = z.array(z.object({
  line: z.union([z.literal(16), z.literal(11)]),
  departure_time: time,
  return_time: time,
}))

export async function loadSchedule() {
  const url = process.env.SUPABASE_URL
  const apikey = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!url || !apikey) throw new Error("Missing Supabase schedule configuration")

  const endpoint = new URL("/rest/v1/baoli_bus_schedule", url)
  endpoint.searchParams.set("select", "line,departure_time,return_time")
  endpoint.searchParams.set("order", "departure_time.asc")
  const response = await fetch(endpoint, {
    headers: { apikey },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Schedule request failed (${response.status})`)

  const rows = schedule.parse(await response.json())
  function trips(line: 16 | 11) {
    return rows.filter(row => row.line === line).map(row => ({
      departureTime: row.departure_time,
      returnTime: row.return_time,
    }))
  }
  return {
    "16号线周浦东": { line: "16号线", destination: "周浦东", times: trips(16), approximateReturn: false },
    "11号线康新公路": { line: "11号线", destination: "康新公路", times: trips(11), approximateReturn: true },
  }
}

export type BusData = Awaited<ReturnType<typeof loadSchedule>>
