import { company, companyAddress } from '@/lib/company'

export function ImpressumPage() {
  return (
    <div className="texture-dots">
      <div className="mx-auto max-w-3xl px-3 py-12 sm:px-6 sm:py-16 lg:py-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-strong dark:text-[#8ec2ff]">
          Rechtliches
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Impressum</h1>

        <section className="mt-8 space-y-2 text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">Angaben zum Unternehmen</h2>
          <p className="font-semibold text-ink">{company.name}</p>
          <p>{company.legalForm}</p>
          <p>{company.street}</p>
          <p>{company.zipCity}</p>
          <p>{company.country}</p>
        </section>

        <section className="mt-8 space-y-2 text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">Kontakt</h2>
          <p>
            E-Mail:{' '}
            <a className="break-all text-ink underline-offset-2 hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </p>
          <p>
            Telefon / WhatsApp:{' '}
            <a
              className="text-ink underline-offset-2 hover:underline"
              href={`https://wa.me/${company.phoneE164}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {company.phoneDisplay}
            </a>
          </p>
        </section>

        <section className="mt-8 space-y-2 text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">Vertretungsberechtigte Person</h2>
          <p>
            {company.manager}, Gesellschafter und Geschäftsführer mit Einzelunterschrift
          </p>
        </section>

        <section className="mt-8 space-y-2 text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">Handelsregister</h2>
          <p>UID: {company.uid}</p>
          <p>CH-ID: {company.chId}</p>
          <p>Registeramt: {company.registerOffice}</p>
          <p>Sitz: Zürich</p>
        </section>

        <section className="mt-8 space-y-2 text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">Haftung für Inhalte</h2>
          <p className="leading-relaxed">
            Die Inhalte dieser Website wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit
            und Aktualität der Angaben übernehmen wir keine Gewähr. Als Diensteanbieter sind wir für
            eigene Inhalte auf dieser Website nach den allgemeinen Gesetzen verantwortlich.
          </p>
        </section>

        <section className="mt-8 space-y-2 text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">Haftung für Links</h2>
          <p className="leading-relaxed">
            Diese Website enthält Links zu WhatsApp und zu OpenStreetMap. Für die Inhalte der verlinkten
            Angebote sind die jeweiligen Anbieter verantwortlich. Eine permanente inhaltliche Kontrolle
            der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar.
          </p>
        </section>

        <p className="mt-8 text-sm text-ink-muted">Stand: Dezember 2026. Adresse gemäss Handelsregister: {companyAddress}.</p>
      </div>
    </div>
  )
}
