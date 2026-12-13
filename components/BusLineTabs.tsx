import { School, TrainFront } from "lucide-react"

interface Props<T extends string> {
  routes: Record<T, { line: string; destination: string; splitAt?: number }>
  activeTab: T
  onTabChange: (tab: T) => void
}

export default function BusLineTabs<T extends string>({ routes, activeTab, onTabChange }: Props<T>) {
  return (
    <div className="routes" role="group" aria-label="选择班车线路">
      {(Object.keys(routes) as T[]).map(key => {
        const { line, destination, splitAt } = routes[key]
        const Icon = line ? TrainFront : School
        return (
          <button key={key} aria-pressed={activeTab === key} onClick={() => onTabChange(key)}>
            <Icon aria-hidden="true" />
            <span>
              <span>{line ? line + " " : destination.slice(0, splitAt)}</span>
              {destination.slice(splitAt)}
            </span>
          </button>
        )
      })}
    </div>
  )
}
