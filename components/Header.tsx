"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const nav = [
  { href: '/', label: 'Home' },
  { href: '/cuccioli', label: 'Cuccioli' },
  { href: '/allevamento', label: 'Allevamento' },
  { href: '/genitori', label: 'Genitori' },
  { href: '/galleria', label: 'Galleria' },
  { href: '/contatti', label: 'Contatti' },
  { href: '/prenotazione', label: 'Prenotazione' }
]

export function Header() {
  const pathname = usePathname()
  return (
    <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="font-black text-xl tracking-tight">
          OroDelCuore
        </Link>
        <nav className="hidden md:flex gap-6 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`hover:text-brand-700 transition-colors ${
                pathname === item.href ? 'text-brand-700' : 'text-slate-700'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/prenotazione" className="btn hidden sm:inline-flex">Prenota un cucciolo</Link>
      </div>
    </header>
  )
}
