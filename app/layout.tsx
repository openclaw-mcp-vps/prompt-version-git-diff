import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptDiff — Git-style diff viewer for AI prompt iterations',
  description: 'Visual diff tool showing prompt changes, performance impact, and rollback capabilities for AI engineers and prompt engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a82dd91c-d8d4-4c35-8ac5-d2327c9d2889"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
