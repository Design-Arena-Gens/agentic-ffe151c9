import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'WiFi Password',
  description: 'Share WiFi credentials easily',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
