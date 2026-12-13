export interface TimeInfo {
  departureTime: string
  returnTime: string
}

export default function TimeEntry({
  departureTime, returnTime, approximateReturn, past, isNext,
}: TimeInfo & { approximateReturn: boolean; past: boolean; isNext: boolean }) {
  return (
    <li className={isNext ? "trip next" : past ? "trip past" : "trip"}>
      <span><span className="sr-only">小区发车</span><time>{departureTime}</time></span>
      <span><span className="sr-only">返程</span>{approximateReturn && <small>约</small>}<time>{returnTime}</time></span>
      <span className="status"><b>{isNext ? "下一班" : past ? "已发车" : "未发车"}</b></span>
    </li>
  )
}
