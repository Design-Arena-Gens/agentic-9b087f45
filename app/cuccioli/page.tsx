import Image from 'next/image'

const puppies = [
  {
    name: 'Aria',
    desc: 'Femmina, dolce e curiosa. Pronta a fine mese.',
    img: 'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=1600&auto=format&fit=crop'
  },
  {
    name: 'Bruno',
    desc: 'Maschio, giocherellone e socievole. Ideale per famiglie.',
    img: 'https://images.unsplash.com/photo-1583336663277-620dc1996580?q=80&w=1600&auto=format&fit=crop'
  },
  {
    name: 'Luna',
    desc: 'Femmina, molto equilibrata. Ottima attitudine all?addestramento.',
    img: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=1600&auto=format&fit=crop'
  }
]

export default function CuccioliPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title font-serif">Cuccioli disponibili</h1>
        <p className="section-subtitle">Contattaci per conoscere disponibilit?, pedigree e condizioni.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {puppies.map((p) => (
            <div key={p.name} className="rounded-xl border overflow-hidden bg-white">
              <div className="relative aspect-[4/3]">
                <Image alt={p.name} src={p.img} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-slate-600 mt-1">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
