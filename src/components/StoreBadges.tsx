import { motion } from 'framer-motion'
import {
  APP_STORE_URL,
  COMING_SOON_MESSAGES,
  GOOGLE_PLAY_URL,
} from '../config/site'
import { useToast } from './ToastProvider'

type StoreBadgesProps = {
  tone?: 'light' | 'dark'
  className?: string
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
    </svg>
  )
}

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="#4285F4"
        d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.993.609-1.335z"
      />
      <path
        fill="#34A853"
        d="M5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"
      />
      <path
        fill="#FBBC04"
        d="M17.698 9.509l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491z"
      />
      <path
        fill="#EA4335"
        d="M14.499 12.707l2.302 2.302-10.937 6.333 8.635-8.635z"
      />
    </svg>
  )
}

export function StoreBadges({ tone = 'light', className = '' }: StoreBadgesProps) {
  const { handleLaunchLink } = useToast()

  const badgeStyle =
    tone === 'dark'
      ? 'border-slate-700 bg-slate-800/90 text-white hover:border-slate-500 hover:bg-slate-800'
      : 'border-slate-200 bg-white text-slate-900 shadow-sm hover:border-slate-300 hover:bg-slate-50'

  const subTextStyle = tone === 'dark' ? 'text-slate-400' : 'text-slate-500'

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <motion.button
        type="button"
        onClick={() =>
          handleLaunchLink(GOOGLE_PLAY_URL, COMING_SOON_MESSAGES.store)
        }
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${badgeStyle}`}
      >
        <GooglePlayIcon className="size-5 shrink-0" />
        <span className="flex flex-col leading-tight">
          <span className={`text-[10px] font-medium uppercase tracking-wider ${subTextStyle}`}>
            Get it on
          </span>
          <span className="font-sans text-sm font-semibold">Google Play</span>
        </span>
      </motion.button>

      <motion.button
        type="button"
        onClick={() =>
          handleLaunchLink(APP_STORE_URL, COMING_SOON_MESSAGES.store)
        }
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${badgeStyle}`}
      >
        <AppleIcon className="size-5 shrink-0" />
        <span className="flex flex-col leading-tight">
          <span className={`text-[10px] font-medium uppercase tracking-wider ${subTextStyle}`}>
            Download on the
          </span>
          <span className="font-sans text-sm font-semibold">App Store</span>
        </span>
      </motion.button>
    </div>
  )
}
