"use client"

import { Clock3, BusFront } from "lucide-react"
import { useState, useEffect } from "react"
import BusSchedule from "./BusSchedule"
import BusLineTabs from "./BusLineTabs"

import type { BusData } from "../lib/schedule"

const clock = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
})

export default function Shuttle({ busData }: { busData: BusData }) {
  const [activeTab, setActiveTab] = useState<keyof BusData>("16号线周浦东")
  const [now, setNow] = useState("")

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    function update() {
      clearTimeout(timer)
      setNow(clock.format(new Date()))
      timer = setTimeout(update, 60000 - Date.now() % 60000)
    }
    update()
    document.addEventListener("visibilitychange", update)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("visibilitychange", update)
    }
  }, [])

  return (
    <main className="shuttle" data-line={busData[activeTab].line}>
      <header className="masthead">
        <h1><span><BusFront aria-hidden="true" /></span>保利艾庐班车</h1>
        <div className="clock"><Clock3 aria-hidden="true" /><span>当前时间</span> <strong>{now || "--:--"}</strong></div>
      </header>
      <BusLineTabs<keyof BusData> routes={busData} activeTab={activeTab} onTabChange={setActiveTab} />
      <BusSchedule {...busData[activeTab]} now={now} />
    </main>
  )
}
