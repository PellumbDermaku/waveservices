import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cn } from '@/lib/cn'
import { company } from '@/lib/company'
import { CONSENT_EVENT, readConsent, writeConsent, type ConsentValue } from '@/lib/consent'

const WHATSAPP_DISPLAY = company.phoneDisplay
const WHATSAPP_E164 = company.phoneE164
const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_E164}`
const CONTACTED_PHONES_KEY = 'wave-services-contacted-phones'

const LIMITS = {
  name: 80,
  email: 120,
  phone: 30,
  pickup: 120,
  destination: 120,
  message: 1000,
} as const

const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/

function phoneDigits(value: string) {
  const digits = value.replace(/\D/g, '')
  return digits.startsWith('00') ? digits.slice(2) : digits
}

function isValidEmail(value: string) {
  const email = value.trim().toLowerCase()
  if (!EMAIL_PATTERN.test(email)) return false
  if (email.includes('..')) return false
  const [local, domain] = email.split('@')
  if (!local || !domain) return false
  if (local.startsWith('.') || local.endsWith('.')) return false
  if (domain.startsWith('.') || domain.endsWith('.') || domain.startsWith('-') || domain.includes('-.') || domain.includes('.-')) {
    return false
  }
  return true
}

type DnsJson = {
  Status: number
  Answer?: { type: number; data: string }[]
}

async function queryDns(name: string, type: 'MX' | 'A' | 'AAAA'): Promise<DnsJson | null> {
  const urls = [
    `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`,
    `https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${type}`,
  ]

  for (const url of urls) {
    try {
      const response = await fetch(url, {
        headers: { Accept: 'application/dns-json' },
        signal: AbortSignal.timeout(4000),
      })
      if (!response.ok) continue
      return (await response.json()) as DnsJson
    } catch {
      continue
    }
  }

  return null
}

async function domainCanReceiveMail(domain: string): Promise<'yes' | 'no' | 'unknown'> {
  const mx = await queryDns(domain, 'MX')
  if (!mx) return 'unknown'
  if (mx.Status === 3) return 'no'

  const mxAnswers = (mx.Answer ?? []).filter((answer) => answer.type === 15)
  const nullMx = mxAnswers.length === 1 && mxAnswers[0].data.trim().endsWith('.')
    && mxAnswers[0].data.trim().split(/\s+/).at(-1) === '.'
  if (nullMx) return 'no'
  if (mxAnswers.length > 0) return 'yes'

  const a = await queryDns(domain, 'A')
  if (a?.Status === 3) return 'no'
  if ((a?.Answer ?? []).some((answer) => answer.type === 1)) return 'yes'

  const aaaa = await queryDns(domain, 'AAAA')
  if ((aaaa?.Answer ?? []).some((answer) => answer.type === 28)) return 'yes'
  if (mx.Status === 0) return 'no'
  return 'unknown'
}

const schema = z.object({
  name: z.string().trim().min(2, 'Der Name ist erforderlich').max(LIMITS.name, 'Der Name ist zu lang'),
  email: z
    .string()
    .trim()
    .max(LIMITS.email, 'Die E-Mail-Adresse ist zu lang')
    .refine(isValidEmail, 'Geben Sie eine gültige E-Mail-Adresse ein'),
  phone: z
    .string()
    .trim()
    .min(1, 'Die Telefonnummer ist erforderlich')
    .max(LIMITS.phone, 'Die Telefonnummer ist zu lang')
    .refine((value) => {
      const digits = phoneDigits(value)
      return digits.length >= 8 && digits.length <= 15
    }, 'Die Telefonnummer muss 8 bis 15 Ziffern haben'),
  pickup: z.string().trim().min(3, 'Geben Sie den Abfahrtsort ein').max(LIMITS.pickup, 'Der Abfahrtsort ist zu lang'),
  destination: z
    .string()
    .trim()
    .min(3, 'Geben Sie das Ziel ein')
    .max(LIMITS.destination, 'Das Ziel ist zu lang'),
  message: z
    .string()
    .trim()
    .min(10, 'Die Nachricht muss mindestens 10 Zeichen haben')
    .max(LIMITS.message, 'Die Nachricht ist zu lang'),
})

type FormValues = z.infer<typeof schema>

function readContactedPhones(): string[] {
  try {
    const raw = localStorage.getItem(CONTACTED_PHONES_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string' && /^\d{8,15}$/.test(item))
  } catch {
    return []
  }
}

function saveContactedPhone(digits: string) {
  const next = Array.from(new Set([...readContactedPhones(), digits]))
  try {
    localStorage.setItem(CONTACTED_PHONES_KEY, JSON.stringify(next))
  } catch {
    return
  }
}

function openWhatsApp(url: string) {
  const opened = window.open(url, '_blank')
  if (opened) {
    opened.opener = null
    return true
  }
  window.location.assign(url)
  return false
}

function WhatsAppContinue({
  title,
  body,
  onUseAnotherNumber,
}: {
  title: string
  body: string
  onUseAnotherNumber?: () => void
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface-elevated p-5 sm:p-6">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{body}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={WHATSAPP_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center rounded-xl bg-brand px-6 text-sm font-bold text-white hover:bg-brand-strong"
        >
          Weiter in WhatsApp
        </a>
        {onUseAnotherNumber ? (
          <button
            type="button"
            onClick={onUseAnotherNumber}
            className="text-sm font-medium text-ink underline-offset-2 hover:underline"
          >
            Mit einer anderen Nummer senden
          </button>
        ) : null}
      </div>
    </div>
  )
}

export function ContactPage() {
  const [contactedPhones, setContactedPhones] = useState<string[]>(() => readContactedPhones())
  const [justSubmitted, setJustSubmitted] = useState(false)
  const [consent, setConsent] = useState<ConsentValue | null>(() => readConsent())

  useEffect(() => {
    const sync = () => setConsent(readConsent())
    window.addEventListener(CONSENT_EVENT, sync)
    return () => window.removeEventListener(CONSENT_EVENT, sync)
  }, [])
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const phoneValue = watch('phone') ?? ''
  const currentDigits = phoneDigits(phoneValue)
  const phoneAlreadyUsed = currentDigits.length >= 8 && contactedPhones.includes(currentDigits)

  const continueCopy = useMemo(
    () => ({
      title: 'Die Anfrage wurde in WhatsApp geöffnet',
      body: 'Diese Nummer hat die Formularanfrage gesendet. Schreiben Sie zur Fortsetzung nur im WhatsApp-Chat.',
    }),
    [],
  )

  const onSubmit = async (data: FormValues) => {
    if (readConsent() !== 'accepted') {
      setError('message', { message: 'Bitte akzeptieren Sie zuerst die Nutzungsbedingungen.' })
      return
    }

    const digits = phoneDigits(data.phone)
    if (contactedPhones.includes(digits)) {
      setJustSubmitted(false)
      openWhatsApp(WHATSAPP_CHAT_URL)
      return
    }

    const domain = data.email.trim().toLowerCase().split('@')[1]
    const mailDomain = domain ? await domainCanReceiveMail(domain) : 'no'
    if (mailDomain === 'no') {
      setError('email', { message: 'Diese E-Mail-Adresse existiert nicht' })
      return
    }
    if (mailDomain === 'unknown') {
      setError('email', { message: 'Die E-Mail-Adresse konnte nicht geprüft werden. Bitte versuchen Sie es erneut.' })
      return
    }

    const text = [
      'Guten Tag, ich habe eine Anfrage über die Website von Wave Services GmbH.',
      '',
      `Name: ${data.name}`,
      `E-Mail: ${data.email.trim().toLowerCase()}`,
      `Telefon: ${data.phone}`,
      `Abfahrt: ${data.pickup}`,
      `Ziel: ${data.destination}`,
      `Nachricht: ${data.message}`,
    ].join('\n')

    const url = `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent(text)}`
    const openedInNewTab = openWhatsApp(url)
    saveContactedPhone(digits)
    setContactedPhones(readContactedPhones())
    setJustSubmitted(true)
    reset()

    if (!openedInNewTab) return
    toast.success('WhatsApp wurde geöffnet. Senden Sie die Nachricht dort.')
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-3 py-12 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-24">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Kontakt</h1>
        <p className="mt-3 text-ink-muted">
          Schreiben Sie uns für Transport, Logistik, Events oder Unterstützung.
        </p>
        <div className="mt-8 space-y-3 text-sm text-ink-muted">
          <p>
            {company.street}
            <br />
            {company.zipCity}
            <br />
            {company.country}
          </p>
          <p>
            E-Mail:{' '}
            <a className="break-all text-ink underline-offset-2 hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </p>
          <p>
            Tel / WhatsApp:{' '}
            <a
              className="text-ink underline-offset-2 hover:underline"
              href={WHATSAPP_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </p>
          <p>Schreiben Sie uns jederzeit.</p>
        </div>
      </div>

      {consent !== 'accepted' ? (
        <div className="rounded-2xl border border-line bg-surface-elevated p-5 sm:p-6">
          <h2 className="font-display text-xl font-semibold">Bedingungen noch nicht akzeptiert</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Das Kontaktformular kann erst gesendet werden, wenn Sie die Nutzungsbedingungen und die
            Datenschutzerklärung akzeptieren.
          </p>
          <div className="mt-5">
            <Button type="button" onClick={() => writeConsent('accepted')}>
              Bedingungen akzeptieren
            </Button>
          </div>
        </div>
      ) : justSubmitted ? (
        <WhatsAppContinue
          title={continueCopy.title}
          body={continueCopy.body}
          onUseAnotherNumber={() => {
            setJustSubmitted(false)
            reset()
          }}
        />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input label="Name" maxLength={LIMITS.name} autoComplete="name" error={errors.name?.message} {...register('name')} />
          <Input
            label="E-Mail"
            type="email"
            maxLength={LIMITS.email}
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Telefonnummer"
            type="tel"
            maxLength={LIMITS.phone}
            autoComplete="tel"
            error={errors.phone?.message}
            {...register('phone')}
          />
          <Input label="Abfahrtsort" maxLength={LIMITS.pickup} error={errors.pickup?.message} {...register('pickup')} />
          <Input label="Ziel" maxLength={LIMITS.destination} error={errors.destination?.message} {...register('destination')} />
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">Nachricht</span>
            <textarea
              rows={5}
              maxLength={LIMITS.message}
              className={cn(
                'w-full rounded-xl border bg-surface-elevated px-3.5 py-3 text-sm outline-none focus:ring-2',
                errors.message
                  ? 'border-danger focus:border-danger focus:ring-danger/20'
                  : 'border-line focus:border-brand focus:ring-brand/30',
              )}
              {...register('message')}
            />
            {errors.message ? (
              <span className="text-xs text-danger">{errors.message.message}</span>
            ) : null}
          </label>
          <p className="text-xs leading-relaxed text-ink-muted">
            Mit dem Absenden öffnet sich WhatsApp. Die eingegebenen Angaben werden dabei in die
            Nachricht übernommen. Hinweise zur Bearbeitung finden Sie in der{' '}
            <NavLink to="/datenschutz" className="text-ink underline-offset-2 hover:underline">
              Datenschutzerklärung
            </NavLink>
            .
          </p>
          {phoneAlreadyUsed ? (
            <WhatsAppContinue
              title="Diese Nummer hat die Anfrage bereits gesendet"
              body="Das Formular kann pro Nummer nur einmal gesendet werden. Setzen Sie das Gespräch in WhatsApp fort."
            />
          ) : (
            <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
              {isSubmitting ? 'Wird geprüft…' : 'Nachricht senden'}
            </Button>
          )}
        </form>
      )}
    </div>
  )
}
