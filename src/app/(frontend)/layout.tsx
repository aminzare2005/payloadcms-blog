import { ReactNode } from 'react'
import { ThemeProvider } from 'next-themes'
import './global.css'

export const metadata = {
  description: 'Blog Template',
  title: 'Blog Template + PayloadCMS',
}

export default async function RootLayout(props: { children: ReactNode }) {
  const { children } = props

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <main className="max-w-2xl mx-auto px-4 pb-8 pt-20 min-h-dvh">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
