import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { LOGO_SVG } from '../config/site'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

type ToastItem = {
  id: number
  message: string
}

type ToastContextValue = {
  showToast: (message: string) => void
  handleLaunchLink: (url: string, fallbackMessage: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null)
  const timerRef = useRef<number | null>(null)

  const dismiss = useCallback(() => {
    setToast(null)
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const showToast = useCallback((message: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    setToast({ id: Date.now(), message })
    timerRef.current = window.setTimeout(() => {
      setToast(null)
      timerRef.current = null
    }, 3600)
  }, [])

  const handleLaunchLink = useCallback(
    (url: string, fallbackMessage: string) => {
      if (url.trim()) {
        window.open(url, '_blank', 'noopener,noreferrer')
        return
      }
      showToast(fallbackMessage)
    },
    [showToast],
  )

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  return (
    <ToastContext.Provider value={{ showToast, handleLaunchLink }}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-20 z-[100] flex justify-center px-4 md:bottom-6"
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence mode="wait">
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              role="status"
              className="pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl border border-blue-200/90 border-l-4 border-l-primary bg-white px-4 py-3 text-slate-900 shadow-[0_18px_45px_-12px_rgba(37,99,235,0.25),0_4px_16px_-4px_rgba(15,23,42,0.08)] backdrop-blur-md"
            >
              <span className="flex h-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 px-2.5 ring-1 ring-blue-100">
                <img
                  src={LOGO_SVG}
                  alt=""
                  aria-hidden
                  className="h-4 w-auto object-contain"
                />
              </span>
              <p className="font-sans text-sm font-medium leading-snug text-slate-800">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={dismiss}
                aria-label="Dismiss notification"
                className="ml-1 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X className="size-4" aria-hidden />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return ctx
}
