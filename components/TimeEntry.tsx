import { UserRound } from "lucide-react"

export interface TimeInfo {
  departureTime: string
  returnTime: string
  isReturnTimeAccurate: boolean
  driverName: string
  vehiclePlate: string
  busColor: string
}

export default function TimeEntry({
  departureTime, returnTime, isReturnTimeAccurate, driverName, vehiclePlate,
  busColor, past, isNext,
}: TimeInfo & { past: boolean; isNext: boolean }) {
  return (
    <li className={isNext ? "trip next" : past ? "trip past" : "trip"}>
      <span><span className="sr-only">小区发车</span><time>{departureTime}</time></span>
      <span><span className="sr-only">返程</span><time>{returnTime}</time>{!isReturnTimeAccurate && <small>左右</small>}</span>
      <span className="driver"><UserRound aria-hidden="true" />{driverName}</span>
      <span className="plate">
        <i style={{ backgroundColor: busColor }} role="img"
          aria-label={busColor === "#ADD8E6" ? "浅蓝色车" : busColor === "#FFA500" ? "橙色车" : "黄色车"} />
        {vehiclePlate}
      </span>
      <span className="status"><b>{isNext ? "下一班" : past ? "已发车" : "未发车"}</b></span>
    </li>
  )
}
