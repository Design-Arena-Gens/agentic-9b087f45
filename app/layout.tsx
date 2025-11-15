import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Inter, Playfair_Display } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  metadataBase: new URL('https://agentic-9b087f45.vercel.app'),
  title: {
    default: 'OroDelCuore ? Allevamento Golden Retriever',
    template: '%s ? OroDelCuore'
  },
  description:
    'Allevamento etico di Golden Retriever in Italia: cuccioli selezionati, salute certificata, carattere equilibrato. Prenota il tuo cucciolo.',
  openGraph: {
    title: 'OroDelCuore ? Allevamento Golden Retriever',
    description:
      'Allevamento etico di Golden Retriever in Italia: cuccioli selezionati, salute certificata, carattere equilibrato.',
    type: 'website',
    url: 'https://agentic-9b087f45.vercel.app'
  },
  alternates: { canonical: '/' },
  icons: { shortcut: '/favicon.ico' }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
