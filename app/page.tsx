// app/page.tsx (Server Component - can have metadata)
import { Metadata } from 'next'
import PageContent from './Comptoents/PageContent/pageContent'

export const metadata: Metadata = {
  title: 'Tasks - Task Management App',
  description: 'View and manage all of your tasks',
}

export default function Page() {
  return <PageContent />
}