import { Inter, Source_Serif_4 } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const sourceSerif = Source_Serif_4({ subsets: ['latin'], variable: '--font-source-serif' })

export const metadata = {
  title: 'E-KNOT NEWS - AI-Powered Civic Infrastructure News',
  description: 'Your trusted source for infrastructure and utility news, powered by AI verification for accuracy you can rely on.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable} bg-background`}>
      <body>{children}</body>
    </html>
  )
}
