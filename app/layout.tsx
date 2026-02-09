import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import './globals.css'

import Header from './Comptoents/Header/Header'

export const metadata: Metadata = {
  title: 'Task Management App',
  description: 'Simple and efficient task management',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container-main">{children}</main>
        <Toaster position="top-right" />
      </body>
    </html>
  )
}