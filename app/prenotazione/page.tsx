import { ReservationForm } from '@/components/ReservationForm'

export default function PrenotazionePage() {
  return (
    <section className="section">
      <div className="container grid lg:grid-cols-2 gap-8">
        <div>
          <h1 className="section-title font-serif">Prenotazione cucciolo</h1>
          <p className="section-subtitle">
            Compila il modulo per inviare una richiesta di prenotazione. Ti ricontatteremo con i
            dettagli su disponibilit? e tempi.
          </p>
          <div className="mt-6 rounded-xl border p-6 bg-white">
            <ReservationForm />
          </div>
        </div>
        <div className="rounded-xl border p-6 bg-white">
          <h2 className="font-semibold text-lg">Come funziona</h2>
          <ol className="mt-2 list-decimal ml-4 text-slate-700 space-y-1">
            <li>Compila il modulo con i tuoi dati</li>
            <li>Ti contattiamo per un colloquio conoscitivo</li>
            <li>Conferma della prenotazione</li>
            <li>Aggiornamenti periodici fino alla consegna</li>
          </ol>
        </div>
      </div>
    </section>
  )
}
