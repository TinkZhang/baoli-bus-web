import { useState } from "react"
import { ArrowRight, CalendarDays, House, TrainFront, School, UserRound, BusFront } from "lucide-react"
import TimeEntry, { type TimeInfo } from "./TimeEntry"

interface Props {
  times: TimeInfo[]
  destination: string
  line: string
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

export default function BusSchedule({ times, destination, line, now }: Props) {
  const [upcoming, setUpcoming] = useState(false)
  const next = now ? times.find(t => t.departureTime >= now) : undefined
  const remaining = next ? minutes(next.departureTime) - minutes(now) : 0
  const visible = upcoming ? times.filter(t => t.departureTime >= now) : times
  const Stop = line ? TrainFront : School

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
          <Stop aria-hidden="true" />{destination}
        </div>
      </section>
      <section aria-labelledby="daily">
        <div className="schedule-heading">
          <h2 id="daily"><CalendarDays aria-hidden="true" />今日时刻表</h2>
          <button role="switch" aria-checked={upcoming} onClick={() => setUpcoming(!upcoming)}>
            只看未发车<span />
          </button>
        </div>
        <div className="timetable">
          <div className="columns" aria-hidden="true">
            <span><House />小区发车</span>
            <span><Stop />{line ? "地铁站" : "幼儿园"}返程</span>
            <span><UserRound />司机</span>
            <span><BusFront />车牌号</span>
            <span>状态</span>
          </div>
          <ul>
            {visible.map(t => (
              <TimeEntry key={t.departureTime + t.vehiclePlate} {...t}
                isNext={t.departureTime === next?.departureTime} past={t.departureTime < now} />
            ))}
          </ul>
          {!visible.length && <p role="status">今日班车已全部发出</p>}
        </div>
      </section>
    </>
  )
}
