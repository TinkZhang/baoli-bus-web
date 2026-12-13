import { useState } from "react"
import { ArrowRight, CalendarDays, House, TrainFront } from "lucide-react"
import TimeEntry, { type TimeInfo } from "./TimeEntry"

interface Props {
  times: TimeInfo[]
  destination: string
  approximateReturn: boolean
  now: string
}

function minutes(time: string) {
  const [hours, mins] = time.split(":").map(Number)
  return hours * 60 + mins
}

function countdown(remaining: number) {
  if (remaining === 0) return "现在发车"
  const hours = Math.floor(remaining / 60)
  const mins = remaining % 60
  return ["还有", hours && `${hours} 小时`, mins && `${mins} 分钟`].filter(Boolean).join(" ")
}

export default function BusSchedule({ times, destination, approximateReturn, now }: Props) {
  const [upcoming, setUpcoming] = useState(false)
  if (!times.length) return <p role="status">该线路暂无班次</p>
  const next = now ? times.find(t => t.departureTime >= now) : undefined
  const remaining = next ? minutes(next.departureTime) - minutes(now) : 0
  const visible = upcoming ? times.filter(t => t.departureTime >= now) : times

  return (
    <>
      <section className="departure" aria-label="下一班车">
        <h2><span />{now && !next ? "今日发车已结束" : "下一班车"}</h2>
        <div className="next-time">
          <strong>{next?.departureTime ?? (now ? times[0].departureTime : "--:--")}</strong>
          {now && <span>{next ? countdown(remaining) : "明日首班"}</span>}
        </div>
        <div className="journey">
          <House aria-hidden="true" />保利艾庐
          <ArrowRight aria-label="开往" />
          <TrainFront aria-hidden="true" />{destination}
        </div>
      </section>
      <section aria-labelledby="daily">
        <div className="schedule-heading">
          <h2 id="daily"><CalendarDays aria-hidden="true" />今日时刻表</h2>
          <button role="switch" aria-checked={upcoming} onClick={() => setUpcoming(!upcoming)}>
            只看未发车<span />
          </button>
        </div>
        {approximateReturn && <p className="return-note">{destination}返程时间仅供参考，随到随走。</p>}
        <div className="timetable">
          <div className="columns" aria-hidden="true">
            <span><House />小区发车</span>
            <span><TrainFront />地铁站返程</span>
            <span>发车状态</span>
          </div>
          <ul>
            {visible.map(t => (
              <TimeEntry key={t.departureTime} approximateReturn={approximateReturn} {...t}
                isNext={t.departureTime === next?.departureTime} past={t.departureTime < now} />
            ))}
          </ul>
          {!visible.length && <p role="status">今日班车已全部发出</p>}
        </div>
      </section>
    </>
  )
}
