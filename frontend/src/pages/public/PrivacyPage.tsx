import { NavLink } from 'react-router-dom'
import { company } from '@/lib/company'

export function PrivacyPage() {
  return (
    <div className="texture-dots">
      <div className="mx-auto max-w-3xl px-3 py-12 sm:px-6 sm:py-16 lg:py-24">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-strong dark:text-[#8ec2ff]">
          Rechtliches
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Datenschutzerklärung
        </h1>
        <p className="mt-6 leading-relaxed text-ink-muted">
          Diese Erklärung beschreibt, welche Personendaten beim Besuch dieser Website und bei einer
          Kontaktanfrage bearbeitet werden. Massgebend ist das schweizerische Datenschutzrecht.
        </p>

        <section className="mt-8 space-y-2 text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">1. Verantwortliche Stelle</h2>
          <p>{company.name}</p>
          <p>{company.city}, {company.country}</p>
          <p>
            E-Mail:{' '}
            <a className="break-all text-ink underline-offset-2 hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </p>
          <p>Telefon / WhatsApp: {company.phoneDisplay}</p>
          <p>{`Vertreten durch ${company.manager}.`}</p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">2. Kein eigener Server für Anfragen</h2>
          <p>
            Diese Website ist eine statische Seite. Es gibt kein Benutzerkonto, keine Datenbank und
            keinen eigenen Server, der Kontaktanfragen speichert. Die Website setzt keine Cookies für
            Werbung oder Analyse ein.
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">3. Kontaktformular und WhatsApp</h2>
          <p>
            Wenn Sie das Kontaktformular absenden, werden Name, E-Mail-Adresse, Telefonnummer,
            Abfahrtsort, Ziel und Nachricht in eine WhatsApp-Nachricht übernommen. Die Website selbst
            sendet diese Angaben nicht an einen Server von {company.name}.
          </p>
          <p>
            Mit dem Absenden öffnet sich WhatsApp. Dabei werden die eingegebenen Angaben an WhatsApp
            bzw. Meta übermittelt, sobald Sie die Nachricht dort senden. Für die Bearbeitung durch
            WhatsApp gilt die Datenschutzerklärung von WhatsApp. Wir verwenden die Angaben, um Ihre
            Anfrage zu Transport, Logistik, Kundenservice oder Eventorganisation zu beantworten.
          </p>
          <p>
            Vor dem Öffnen von WhatsApp prüft das Formular, ob die Domain der eingegebenen
            E-Mail-Adresse E-Mails empfangen kann. Dazu wird nur die Domain, nicht die vollständige
            E-Mail-Adresse, an Cloudflare DNS und bei Bedarf an Google DNS gesendet.
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">4. Speicherung im Browser</h2>
          <p>
            Im lokalen Speicher Ihres Browsers können drei Angaben bleiben: die gewählte helle oder
            dunkle Ansicht, die Telefonnummer, mit der das Formular bereits gesendet wurde, und Ihre
            Wahl zu den Nutzungsbedingungen. Die Telefonnummer wird gespeichert, damit dieselbe Nummer
            das Formular nicht erneut absendet. Die Einwilligung bleibt gespeichert, bis Sie sie über
            «Einwilligung ändern» zurücksetzen oder den lokalen Speicher des Browsers löschen.
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">5. Externe Dienste</h2>
          <p>
            Beim Laden der Schriftarten verbindet sich Ihr Browser mit Google Fonts. Dabei kann Ihre
            IP-Adresse an Google übermittelt werden.
          </p>
          <p>
            Auf der Startseite ist eine Karte von OpenStreetMap eingebettet. Beim Anzeigen der Karte
            kann Ihre IP-Adresse an OpenStreetMap übermittelt werden.
          </p>
          <p>
            Wenn Sie uns per E-Mail, Telefon oder WhatsApp direkt kontaktieren, bearbeiten wir die
            Angaben, die Sie uns dabei mitteilen.
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">6. Aufbewahrung</h2>
          <p>
            Anfragen, die uns per WhatsApp oder E-Mail erreichen, bewahren wir so lange auf, wie es
            für die Bearbeitung der Anfrage und für gesetzliche Aufbewahrungspflichten nötig ist.
            Danach werden sie gelöscht, soweit keine Pflicht zur weiteren Aufbewahrung besteht.
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">7. Ihre Rechte</h2>
          <p>
            Sie können Auskunft über die zu Ihrer Person bearbeiteten Daten verlangen und die
            Berichtigung oder Löschung verlangen, soweit keine gesetzliche Pflicht entgegensteht.
            Wenden Sie sich dazu an{' '}
            <a className="break-all text-ink underline-offset-2 hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            .
          </p>
        </section>

        <section className="mt-8 space-y-3 leading-relaxed text-ink-muted">
          <h2 className="font-display text-xl font-semibold text-ink">8. Weitere Hinweise</h2>
          <p>
            Die Angaben zum Unternehmen finden Sie im{' '}
            <NavLink to="/impressum" className="text-ink underline-offset-2 hover:underline">
              Impressum
            </NavLink>
            .
          </p>
          <p>Stand: Dezember 2026.</p>
        </section>
      </div>
    </div>
  )
}
