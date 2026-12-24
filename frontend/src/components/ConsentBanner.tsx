import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { CONSENT_EVENT, readConsent, writeConsent, type ConsentValue } from '@/lib/consent'

export function ConsentBanner() {
  const [consent, setConsent] = useState<ConsentValue | null>(() => readConsent())

  useEffect(() => {
    const sync = () => setConsent(readConsent())
    window.addEventListener(CONSENT_EVENT, sync)
    return () => window.removeEventListener(CONSENT_EVENT, sync)
  }, [])

  if (consent) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4">
      <div
        role="dialog"
        aria-labelledby="consent-title"
        aria-describedby="consent-text"
        className="mx-auto max-w-3xl rounded-2xl border border-line bg-surface-elevated p-4 shadow-lg sm:p-5"
      >
        <h2 id="consent-title" className="font-display text-lg font-semibold text-ink">
          Hinweis zu Bedingungen und Datenschutz
        </h2>
        <p id="consent-text" className="mt-2 text-sm leading-relaxed text-ink-muted">
          Wenn Sie diese Website nutzen, gelten die{' '}
          <NavLink to="/bedingungen" className="text-ink underline-offset-2 hover:underline">
            Nutzungsbedingungen
          </NavLink>{' '}
          und die{' '}
          <NavLink to="/datenschutz" className="text-ink underline-offset-2 hover:underline">
            Datenschutzerklärung
          </NavLink>{' '}
          der Wave Services GmbH. Bitte wählen Sie, ob Sie diese Bedingungen akzeptieren.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="ghost"
            className="w-full border border-line sm:w-auto"
            onClick={() => writeConsent('declined')}
          >
            Ablehnen
          </Button>
          <Button type="button" className="w-full sm:w-auto" onClick={() => writeConsent('accepted')}>
            Akzeptieren
          </Button>
        </div>
      </div>
    </div>
  )
}
