import { ContactForm } from '@/components/ContactForm'

export default function ContattiPage() {
  return (
    <section className="section">
      <div className="container grid lg:grid-cols-2 gap-8">
        <div>
          <h1 className="section-title font-serif">Contattaci</h1>
          <p className="section-subtitle">
            Siamo felici di rispondere alle tue domande e aiutarti a scegliere il cucciolo giusto.
          </p>
          <div className="mt-6 rounded-xl border p-6 bg-white">
            <ContactForm />
          </div>
        </div>
        <div className="rounded-xl border p-6 bg-white">
          <h2 className="font-semibold text-lg">Dove siamo</h2>
          <p className="text-slate-700 mt-2">Italia, appuntamento su richiesta.</p>
          <h2 className="font-semibold text-lg mt-6">Contatti diretti</h2>
          <ul className="mt-2 text-slate-700 space-y-1">
            <li>Email: info@orodelcuore.it</li>
            <li>Telefono: +39 333 123 4567</li>
            <li>Instagram: @orodelcuore.golden</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
