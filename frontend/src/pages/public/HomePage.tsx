import { NavLink } from 'react-router-dom'
import { assetUrl } from '@/lib/assetUrl'

const heroImage = assetUrl('brand/wave-services-banner.jpg')

const fleetPhotos = [
  { src: assetUrl('fleet/van-qytet.jpg'), alt: 'Mercedes V-Class nachts in der Stadt' },
  { src: assetUrl('fleet/van-terminal.jpg'), alt: 'Mercedes V-Class vor dem Terminal' },
  { src: assetUrl('fleet/van-hotel-shi.jpg'), alt: 'Mercedes V-Class vor dem Hotel im Regen' },
  { src: assetUrl('fleet/van-vorne.jpg'), alt: 'Mercedes V-Class von vorne' },
]

export function HomePage() {
  return (
    <div>
      <section className="border-b border-line bg-[#eef6ff] dark:bg-surface">
        <div className="mx-auto max-w-6xl px-3 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-8">
          <img
            src={heroImage}
            alt="Wave Services — Diskret, komfortabel, verlässlich"
            className="h-auto w-full rounded-2xl object-contain"
          />
          <p className="mx-auto mt-6 max-w-3xl text-center font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:mt-8 sm:text-2xl lg:text-3xl">
            Einsteigen, ankommen, sich zu Hause fühlen
          </p>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <NavLink
              to="/contact"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-brand px-6 text-sm font-bold text-white hover:bg-brand-strong"
            >
              Kontaktieren Sie uns
            </NavLink>
            <NavLink
              to="/services"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-line bg-surface-elevated px-6 text-sm font-semibold text-ink hover:bg-line/40"
            >
              Unsere Dienstleistungen
            </NavLink>
          </div>
        </div>
      </section>

      <section className="texture-dots border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-3 py-12 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              So funktioniert es
            </h2>
            <p className="mt-3 text-ink-muted">
              Schreiben Sie uns direkt. Ohne Registrierung — die Anfrage geht an WhatsApp.
            </p>
          </div>
          <ol className="space-y-5">
            {[
              'Öffnen Sie Kontakt und geben Sie Namen, Telefonnummer, Abfahrtsort und Ziel ein.',
              'Tippen Sie auf Nachricht senden. WhatsApp öffnet sich mit dem fertigen Text.',
              'Senden Sie die Nachricht in WhatsApp an +41 79 594 79 79, und wir melden uns bei Ihnen.',
            ].map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand font-display font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-1.5 text-sm leading-relaxed text-ink sm:text-base">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line bg-surface-elevated">
        <div className="mx-auto max-w-6xl px-3 py-12 sm:px-6 sm:py-16 lg:py-20">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Warum Wave Services GmbH</h2>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Erfahrung, Professionalität und Zuverlässigkeit. Schreiben Sie uns direkt, und wir melden uns bei Ihnen.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-3 lg:mt-10">
            {[
              {
                title: 'Mehr als 30 Jahre Erfahrung',
                body: 'Transport, Logistik, Kundenservice und Eventorganisation mit hohen Standards.',
              },
              {
                title: 'Direkte Antwort',
                body: 'Die Anfrage geht an WhatsApp. Ohne Registrierung, mit direkter Antwort.',
              },
              {
                title: 'Zuverlässig und pünktlich',
                body: 'Private Fahrten mit der Mercedes V-Klasse für bis zu 7 Personen, für Flughafentransfers, Teamausflüge, Schul- und Seniorenfahrten in Zürich und der ganzen Schweiz. Schreiben Sie uns einfach Ihren Abfahrtsort und das gewünschte Ziel.',
              },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-t border-line py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-3 sm:px-6">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Flotte</h2>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Mercedes V-Class mit 7 Sitzen, komfortabel und von hoher Qualität.
          </p>
        </div>
        <div className="mt-8 overflow-hidden sm:mt-10">
          <div className="fleet-track flex w-max gap-3 px-3 sm:gap-4 sm:px-4">
            {[...fleetPhotos, ...fleetPhotos].map((photo, index) => (
              <img
                key={`${photo.src}-${index}`}
                src={photo.src}
                alt={index < fleetPhotos.length ? photo.alt : ''}
                aria-hidden={index >= fleetPhotos.length}
                className="h-44 w-[78vw] max-w-80 shrink-0 rounded-2xl object-cover sm:h-64 sm:w-[28rem] sm:max-w-none lg:h-72"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-3 sm:px-6">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Zürich</h2>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Wave Services GmbH in Zürich, Schweiz.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            <iframe
              title="Karte von Zürich"
              src="https://www.openstreetmap.org/export/embed.html?bbox=8.47%2C47.34%2C8.61%2C47.42&layer=mapnik&marker=47.3769%2C8.5417"
              className="h-72 w-full border-0 sm:h-96 lg:h-[28rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
