import Image from 'next/image'

const images = [
  'https://images.unsplash.com/photo-1534361960057-19889db9621e?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507149833265-60c372daea22?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1546525848-3ce03ca516f6?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?q=80&w=1600&auto=format&fit=crop'
]

export default function GalleriaPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title font-serif">Galleria</h1>
        <p className="section-subtitle">Momenti felici con i nostri Golden.</p>
        <div className="mt-8 grid gap-4 grid-cols-2 sm:grid-cols-3">
          {images.map((src, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-lg">
              <Image alt={`Golden ${i + 1}`} src={src} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
