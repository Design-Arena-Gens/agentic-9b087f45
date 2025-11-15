"use client"

import { useState } from 'react'

export function ReservationForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    setStatus('loading')
    setMessage(null)

    try {
      const res = await fetch('/api/prenotazione', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData as any))
      })
      if (!res.ok) throw new Error('Errore nella richiesta')
      setStatus('success')
      setMessage('Richiesta inviata! Ti contatteremo per i prossimi passi.')
      form.reset()
    } catch (err) {
      setStatus('error')
      setMessage('Si ? verificato un errore. Riprova pi? tardi.')
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Nome</label>
          <input name="nome" required className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Cognome</label>
          <input name="cognome" required className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" name="email" required className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Telefono</label>
          <input name="telefono" className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium">Preferenza sesso</label>
        <select name="sesso" className="mt-1 w-full rounded-md border px-3 py-2">
          <option>Indifferente</option>
          <option>Maschio</option>
          <option>Femmina</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium">Messaggio</label>
        <textarea name="messaggio" rows={4} className="mt-1 w-full rounded-md border px-3 py-2" />
      </div>
      <button className="btn" disabled={status === 'loading'}>
        {status === 'loading' ? 'Invio?' : 'Invia richiesta'}
      </button>
      {message && (
        <p className={`text-sm ${status === 'success' ? 'text-green-700' : 'text-red-700'}`}>{message}</p>
      )}
    </form>
  )}
