import Image from 'next/image'

const parents = [
  {
    name: 'Mia',
    role: 'Fattrice',
    info: 'HD A, ED 0/0, occhi liberi, DNA depositato',
    img: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1600&auto=format&fit=crop'
  },
  {
    name: 'Rocky',
    role: 'Riproduttore',
    info: 'HD A, ED 0/0, occhi liberi, DNA depositato',
    img: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?q=80&w=1600&auto=format&fit=crop'
  }
]

export default function GenitoriPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title font-serif">I nostri genitori</h1>
        <p className="section-subtitle">Selezionati per salute, carattere ed equilibrio.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {parents.map((p) => (
            <div key={p.name} className="rounded-xl border overflow-hidden bg-white">
              <div className="relative aspect-[4/3]">
                <Image alt={p.name} src={p.img} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{p.name} ? <span className="text-slate-600">{p.role}</span></h3>
                <p className="text-slate-600 mt-1">{p.info}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
