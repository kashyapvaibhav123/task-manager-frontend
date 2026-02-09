'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'

export default function Header() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container-main flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="text-2xl font-bold text-blue-600"
        >
          📋 Tasks
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex gap-6 items-center"
        >
          <li>
            <Link
              href="/"
              className={`pb-2 transition-colors ${
                isActive('/') ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Tasks
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard"
              className={`pb-2 transition-colors ${
                isActive('/dashboard') ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link href="/create" className="btn-primary">
              + New Task
            </Link>
          </li>
        </motion.ul>
      </nav>
    </header>
  )
}