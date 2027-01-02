import { NavLink } from 'react-router-dom'
import { assetUrl } from '@/lib/assetUrl'

const services = [
  {
    title: 'Transport',
    body: 'Private Fahrten mit der Mercedes V-Klasse für bis zu 7 Personen, für Flughafentransfers, Teamausflüge, Schul- und Seniorenfahrten in Zürich und der ganzen Schweiz. Schreiben Sie uns einfach Ihren Abfahrtsort und das gewünschte Ziel.',
  },
  {
    title: 'Logistik',
    body: 'Logistische Koordination und Unterstützung, abgestimmt auf den Bedarf des Kunden oder Partners.',
  },
  {
    title: 'Kundenservice',
    body: 'Direkte Unterstützung. Die Anfrage von der Kontaktseite öffnet sich in WhatsApp unter +41 79 594 79 79.',
  },
  {
    title: 'Eventorganisation',
    body: 'Hilfe bei der Organisation und Koordination von Events, mit flexiblen Lösungen je nach Anlass.',
  },
]

const fleet = [
  { src: assetUrl('fleet/van-qytet.jpg'), alt: 'Mercedes V-Class nachts in der Stadt' },
  { src: assetUrl('fleet/van-hotel-shi.jpg'), alt: 'Mercedes V-Class vor dem Hotel im Regen' },
]

export function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-3 py-12 sm:px-6 sm:py-16 lg:py-24">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Dienstleistungen</h1>
      <p className="mt-3 max-w-2xl text-ink-muted">
        Transport, Logistik, Kundenservice und Eventorganisation — in Zürich, mit direkter Antwort.
      </p>
      <div className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10">
        {services.map((service) => (
          <article key={service.title}>
            <h2 className="font-display text-xl font-semibold">{service.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.body}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
        {fleet.map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            className="h-48 w-full rounded-2xl object-cover sm:h-52 lg:h-56"
          />
        ))}
      </div>

      <div className="mt-10 sm:mt-14">
        <NavLink
          to="/contact"
          className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-brand px-6 text-sm font-bold text-white hover:bg-brand-strong sm:w-auto"
        >
          Schreiben Sie uns
        </NavLink>
      </div>
    </div>
  )
}
