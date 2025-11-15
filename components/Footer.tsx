export function Footer() {
  return (
    <footer className="border-t bg-slate-50">
      <div className="container py-8 text-sm text-slate-600 grid gap-4 sm:grid-cols-2">
        <p>
          ? {new Date().getFullYear()} OroDelCuore ? Allevamento di Golden Retriever
        </p>
        <p className="sm:text-right">
          P.IVA 01234567890 ? <a href="/contatti" className="text-brand-700 hover:underline">Contatti</a>
        </p>
      </div>
    </footer>
  )
}
