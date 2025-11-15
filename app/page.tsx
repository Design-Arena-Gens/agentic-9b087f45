import Image from 'next/image'
import Link from 'next/link'
import { Hero } from '@/components/Hero'

export default function HomePage() {
  const features = [
    {
      title: 'Salute certificata',
      desc: 'Test genetici e controlli veterinari su tutti i riproduttori.'
    },
    {
      title: 'Benessere e socializzazione',
      desc: 'Cuccioli cresciuti in casa, abituati a persone, rumori e altri cani.'
    },
    {
      title: 'Pedigree e selezione',
      desc: 'Linee di sangue eccellenti per carattere, morfologia e attitudine.'
    }
  ]

  return (
    <>
      <Hero />
      <section className="section">
        <div className="container">
          <h2 className="section-title font-serif">Perch? scegliere OroDelCuore</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border p-6 bg-white">
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="mt-2 text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container grid lg:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
            <Image
              alt="Cuccioli di Golden Retriever"
              src="https://images.unsplash.com/photo-1547489401-03104ef5d733?q=80&w=1600&auto=format&fit=crop"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="section-title font-serif">Cucciolate disponibili</h2>
            <p className="section-subtitle">
              Scopri i cuccioli disponibili e le prossime nascite. Aggiorniamo spesso le
              informazioni con foto e dettagli dei piccoli.
            </p>
            <Link href="/cuccioli" className="btn mt-4 inline-flex">Vedi i cuccioli</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="section-title font-serif">Il nostro allevamento</h2>
            <p className="section-subtitle">
              Siamo un piccolo allevamento familiare in Italia, con l'obiettivo di crescere Golden
              Retriever sani, equilibrati e felici.
            </p>
            <Link href="/allevamento" className="btn mt-4 inline-flex">Conosci la nostra filosofia</Link>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
            <Image
              alt="Golden Retriever con la famiglia"
              src="https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1600&auto=format&fit=crop"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  )
}
