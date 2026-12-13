import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '保利艾庐班车',
  description: '查询保利艾庐班车发车、返程时间及车辆信息',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
