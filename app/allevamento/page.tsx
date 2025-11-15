export default function AllevamentoPage() {
  return (
    <section className="section">
      <div className="container prose max-w-none">
        <h1 className="section-title font-serif not-prose">La nostra filosofia</h1>
        <p className="section-subtitle not-prose">
          Cresciamo Golden Retriever con amore, rispetto e responsabilit?.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border p-6 bg-white">
            <h3 className="font-semibold text-lg">Selezione consapevole</h3>
            <p className="text-slate-700 mt-2">
              I nostri riproduttori sono scelti per salute, carattere e morfologia secondo lo
              standard di razza. Effettuiamo test genetici e radiografie ufficiali.
            </p>
          </div>
          <div className="rounded-xl border p-6 bg-white">
            <h3 className="font-semibold text-lg">Crescita in famiglia</h3>
            <p className="text-slate-700 mt-2">
              I cuccioli nascono e crescono in casa, abituati alle persone e ai rumori quotidiani,
              favorendo un carattere equilibrato e aperto.
            </p>
          </div>
          <div className="rounded-xl border p-6 bg-white">
            <h3 className="font-semibold text-lg">Socializzazione e stimoli</h3>
            <p className="text-slate-700 mt-2">
              Usiamo protocolli di socializzazione precoce e arricchimento ambientale per cuccioli
              curiosi e sicuri.
            </p>
          </div>
          <div className="rounded-xl border p-6 bg-white">
            <h3 className="font-semibold text-lg">Supporto alle famiglie</h3>
            <p className="text-slate-700 mt-2">
              Accompagniamo le famiglie nella scelta del cucciolo e nella crescita, con consigli su
              educazione, alimentazione e benessere.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
