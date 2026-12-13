"use client"

import { Clock3, BusFront, Type } from "lucide-react"
import { useState, useEffect } from "react"
import BusSchedule from "../components/BusSchedule"
import BusLineTabs from "../components/BusLineTabs"

const busData = {
  "16号线周浦东": {
    line: "16号线", destination: "周浦东",
    times: [
      {
        departureTime: "06:30",
        returnTime: "06:45",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "07:30",
        returnTime: "07:45",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "08:30",
        returnTime: "08:45",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "09:30",
        returnTime: "09:45",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "10:30",
        returnTime: "10:45",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "14:30",
        returnTime: "14:45",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "17:00",
        returnTime: "17:15",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "17:30",
        returnTime: "17:45",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "18:00",
        returnTime: "18:15",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "18:30",
        returnTime: "18:45",
        isReturnTimeAccurate: true,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
    ],
  },
  "11号线康新公路": {
    line: "11号线", destination: "康新公路",
    times: [
      {
        departureTime: "07:00",
        returnTime: "07:15",
        isReturnTimeAccurate: false,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "08:00",
        returnTime: "08:15",
        isReturnTimeAccurate: false,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "08:00",
        returnTime: "08:15",
        isReturnTimeAccurate: false,
        driverName: "唐师傅",
        vehiclePlate: "沪CB6185",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "09:00",
        returnTime: "09:15",
        isReturnTimeAccurate: false,
        driverName: "蒙师傅",
        vehiclePlate: "沪CE2630",
        busColor: "#FFD700",
      },
      {
        departureTime: "10:00",
        returnTime: "10:15",
        isReturnTimeAccurate: false,
        driverName: "蒙师傅",
        vehiclePlate: "沪CE2630",
        busColor: "#FFD700",
      },
      {
        departureTime: "14:00",
        returnTime: "14:10",
        isReturnTimeAccurate: false,
        driverName: "蒙师傅",
        vehiclePlate: "沪CE2630",
        busColor: "#FFD700",
      },
      {
        departureTime: "14:40",
        returnTime: "14:50",
        isReturnTimeAccurate: false,
        driverName: "蒙师傅",
        vehiclePlate: "沪CE2630",
        busColor: "#FFD700",
      },
      {
        departureTime: "16:40",
        returnTime: "16:50",
        isReturnTimeAccurate: false,
        driverName: "蒙师傅",
        vehiclePlate: "沪CE2630",
        busColor: "#FFD700",
      },
    ],
  },
  "康弘幼儿园": {
    line: "", destination: "康弘幼儿园", splitAt: 2,
    times: [
      {
        departureTime: "07:45",
        returnTime: "08:00",
        isReturnTimeAccurate: false,
        driverName: "蒙师傅",
        vehiclePlate: "沪CE2630",
        busColor: "#FFA500",
      },
      {
        departureTime: "07:45",
        returnTime: "08:00",
        isReturnTimeAccurate: false,
        driverName: "唐师傅",
        vehiclePlate: "沪CB6186",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "08:15",
        returnTime: "08:30",
        isReturnTimeAccurate: false,
        driverName: "蒙师傅",
        vehiclePlate: "沪CE2630",
        busColor: "#FFD700",
      },
      {
        departureTime: "08:15",
        returnTime: "08:30",
        isReturnTimeAccurate: false,
        driverName: "唐师傅",
        vehiclePlate: "沪CB6186",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "15:55",
        returnTime: "16:05",
        isReturnTimeAccurate: false,
        driverName: "蒙师傅",
        vehiclePlate: "沪CE2630",
        busColor: "#FFD700",
      },
      {
        departureTime: "16:00",
        returnTime: "16:15",
        isReturnTimeAccurate: false,
        driverName: "姚师傅",
        vehiclePlate: "沪DG4796",
        busColor: "#ADD8E6",
      },
      {
        departureTime: "16:15",
        returnTime: "16:25",
        isReturnTimeAccurate: false,
        driverName: "蒙师傅",
        vehiclePlate: "沪CE2630",
        busColor: "#FFD700",
      },
    ],
  },
}

const clock = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
})

export default function Home() {
  const [activeTab, setActiveTab] = useState<keyof typeof busData>("16号线周浦东")
  const [large, setLarge] = useState(false)
  const [now, setNow] = useState("")

  useEffect(() => {
    try {
      setLarge(localStorage.getItem("largeText") === "true")
    } catch {
      // Storage may be unavailable in private browsing.
    }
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

  function toggleText() {
    setLarge(!large)
    try {
      localStorage.setItem("largeText", String(!large))
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }

  return (
    <main className={large ? "shuttle large" : "shuttle"}>
      <header className="masthead">
        <h1><span><BusFront aria-hidden="true" /></span>保利艾庐班车</h1>
        <div className="clock"><Clock3 aria-hidden="true" />当前时间 <strong>{now || "--:--"}</strong></div>
        <button className="text-size" aria-pressed={large} onClick={toggleText}>
          <Type aria-hidden="true" />大字版
        </button>
      </header>
      <BusLineTabs<keyof typeof busData> routes={busData} activeTab={activeTab} onTabChange={setActiveTab} />
      <BusSchedule {...busData[activeTab]} now={now} />
    </main>
  )
}
