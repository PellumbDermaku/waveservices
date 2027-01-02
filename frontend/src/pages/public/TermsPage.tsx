import { NavLink } from 'react-router-dom'
import { company } from '@/lib/company'

export function TermsPage() {
  return (
    <div className="texture-dots">
      <div className="mx-auto max-w-3xl px-3 py-12 sm:px-6 sm:py-16 lg:py-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-strong dark:text-[#8ec2ff]">
          Rechtliches
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Nutzungsbedingungen
        </h1>
        <p className="mt-6 leading-relaxed text-ink-muted">
          Diese Bedingungen gelten für die Nutzung der Website von {company.name}, {company.city}, {company.country}.
        </p>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">1. Zweck der Website</h2>
          <p>
            Die Website informiert über Transport, Logistik, Kundenservice und Eventorganisation.
            Eine Anfrage über das Kontaktformular ist noch keine bestätigte Buchung. Eine Leistung
            kommt erst zustande, wenn wir die Anfrage ausdrücklich bestätigen.
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">2. Kontaktanfragen</h2>
          <p>
            Das Kontaktformular öffnet WhatsApp. Die eingegebenen Angaben werden in die Nachricht
            übernommen. Bitte senden Sie nur richtige Angaben und keine Daten, die für die Anfrage
            nicht nötig sind.
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">3. Zulässige Nutzung</h2>
          <p>
            Die Website darf nur rechtmässig genutzt werden. Untersagt sind insbesondere Versuche,
            die Seite zu stören, fremde Angaben zu verwenden oder Inhalte ohne Erlaubnis zu
            übernehmen.
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">4. Datenschutz</h2>
          <p>
            Wie Personendaten bearbeitet werden, steht in der{' '}
            <NavLink to="/datenschutz" className="text-ink underline-offset-2 hover:underline">
              Datenschutzerklärung
            </NavLink>
            . Die Angaben zum Unternehmen stehen im{' '}
            <NavLink to="/impressum" className="text-ink underline-offset-2 hover:underline">
              Impressum
            </NavLink>
            .
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">5. Änderungen</h2>
          <p>
            Wir können diese Bedingungen anpassen. Massgebend ist die Fassung, die auf dieser Seite
            veröffentlicht ist.
          </p>
          <p>Stand: Dezember 2026.</p>
        </section>
      </div>
    </div>
  )
}
