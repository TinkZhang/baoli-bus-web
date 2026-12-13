import Shuttle from "../components/Shuttle"
import { loadSchedule } from "../lib/schedule"

export const dynamic = "force-dynamic"

export default async function Home() {
  try {
    const busData = await loadSchedule()
    return <Shuttle busData={busData} />
  } catch (error) {
    console.error("Unable to load bus schedule", error instanceof Error ? error.message : "Unknown error")
    return (
      <main className="shuttle" data-line="16号线">
        <p role="alert">暂时无法加载班车时刻表。</p>
        <a className="underline" href="/">重新加载</a>
      </main>
    )
  }
}
