import { TrainFront } from "lucide-react"

interface Props<T extends string> {
  routes: Record<T, { line: string; destination: string }>
  activeTab: T
  onTabChange: (tab: T) => void
}

export default function BusLineTabs<T extends string>({ routes, activeTab, onTabChange }: Props<T>) {
  return (
    <div className="routes" role="group" aria-label="选择班车线路">
      {(Object.keys(routes) as T[]).map(key => {
        const { line, destination } = routes[key]
        return (
          <button key={key} data-line={line} aria-pressed={activeTab === key} onClick={() => onTabChange(key)}>
            <TrainFront aria-hidden="true" />
            <span><span>{line} </span>{destination}</span>
          </button>
        )
      })}
    </div>
  )
}
