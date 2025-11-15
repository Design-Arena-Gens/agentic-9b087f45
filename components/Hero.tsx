import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-b from-white to-orange-50">
      <div className="container grid lg:grid-cols-2 gap-10 items-center section">
        <div>
          <h1 className="section-title font-serif text-4xl sm:text-5xl">
            Allevamento di Golden Retriever in Italia
          </h1>
          <p className="section-subtitle">
            Cuccioli cresciuti in famiglia con amore, selezione attenta per salute, bellezza e
            carattere equilibrato.
          </p>
          <div className="mt-6 flex gap-4">
            <Link href="/prenotazione" className="btn">Prenota un cucciolo</Link>
            <Link href="/cuccioli" className="btn-outline">Cucciolate disponibili</Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl">
          <Image
            alt="Golden Retriever felice in un prato"
            src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1600&auto=format&fit=crop"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}
