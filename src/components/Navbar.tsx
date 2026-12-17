import { ArrowUpRight } from 'lucide-react'
import { COMING_SOON_MESSAGES, LOGO_SVG, WEB_APP_URL } from '../config/site'
import { Button } from './Button'
import { useToast } from './ToastProvider'

const links = [
  { label: 'Features', href: '#features' },
  { label: 'Gamification', href: '#gamification' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const

export function Navbar() {
  const { handleLaunchLink } = useToast()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/80 font-sans backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex shrink-0 items-center py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <img
            src={LOGO_SVG}
            alt="Joby"
            className="h-7 w-auto max-h-9 max-w-[min(180px,46vw)] object-contain object-left sm:h-8"
            decoding="async"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <Button
            onClick={() =>
              handleLaunchLink(WEB_APP_URL, COMING_SOON_MESSAGES.webApp)
            }
            variant="primary"
            className="!px-4 !py-2 !text-sm"
          >
            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
            Open Web App
          </Button>
        </nav>

        {/* Mobile: Just the CTA, no hamburger menu since we have a bottom nav */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            onClick={() =>
              handleLaunchLink(WEB_APP_URL, COMING_SOON_MESSAGES.webApp)
            }
            variant="primary"
            className="!px-3 !py-2 !text-xs"
          >
            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
            Open Web App
          </Button>
        </div>
      </div>
    </header>
  )
}
