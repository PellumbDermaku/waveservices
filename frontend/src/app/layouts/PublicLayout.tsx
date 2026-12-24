import { NavLink, Outlet } from 'react-router-dom'
import { ConsentBanner } from '@/components/ConsentBanner'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { cn } from '@/lib/cn'
import { company } from '@/lib/company'
import { clearConsent } from '@/lib/consent'

const links = [
  { to: '/about', label: 'Über uns' },
  { to: '/services', label: 'Dienstleistungen' },
  { to: '/contact', label: 'Kontakt' },
]

function NavItems({ className }: { className?: string }) {
  return (
    <nav className={cn('flex items-center gap-3 sm:gap-5 md:gap-6', className)}>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            cn(
              'whitespace-nowrap py-1 text-[13px] font-medium text-ink-muted transition hover:text-ink sm:text-sm',
              isActive && 'text-ink',
            )
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-surface/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6">
          <NavLink
            to="/"
            className="min-w-0 truncate font-display text-base font-bold tracking-tight text-ink sm:text-xl"
          >
            <span className="text-brand-strong dark:text-[#8ec2ff]">Wave</span> Services GmbH
          </NavLink>

          <NavItems className="hidden md:flex" />

          <ThemeToggle className="shrink-0" />
        </div>

        <div className="border-t border-line/70 px-3 py-2.5 md:hidden">
          <NavItems className="justify-center" />
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-line bg-surface-elevated">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-3 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:py-10">
          <div>
            <p className="font-display text-lg font-bold">Wave Services GmbH</p>
            <p className="mt-1 max-w-sm text-sm text-ink-muted">
              Transport, Logistik und professionelle Dienstleistungen in Zürich.
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              {company.street}, {company.zipCity}
            </p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <NavLink to="/impressum" className="text-ink underline-offset-2 hover:underline">
                Impressum
              </NavLink>
              <NavLink to="/datenschutz" className="text-ink underline-offset-2 hover:underline">
                Datenschutz
              </NavLink>
              <NavLink to="/bedingungen" className="text-ink underline-offset-2 hover:underline">
                Nutzungsbedingungen
              </NavLink>
              <button
                type="button"
                className="text-ink underline-offset-2 hover:underline"
                onClick={() => clearConsent()}
              >
                Einwilligung ändern
              </button>
            </p>
          </div>
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} Wave Services GmbH. Alle Rechte vorbehalten.
          </p>
        </div>
      </footer>

      <ConsentBanner />
    </div>
  )
}
