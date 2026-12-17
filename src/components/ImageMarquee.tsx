import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import {
  useCallback,
  useEffect,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { MARQUEE_TABS, type MockupItem } from '../data/mockups'
import { PhoneFrame } from './PhoneFrame'

const TABS = [
  { id: 'common', label: 'Common' },
  { id: 'jobSeekers', label: 'Job Seekers' },
  { id: 'company', label: 'Company' },
] as const

type TabId = (typeof TABS)[number]['id']

function wrapIndex(index: number, length: number) {
  return ((index % length) + length) % length
}

export function ImageMarquee() {
  const [activeTab, setActiveTab] = useState<TabId>('jobSeekers')
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const items: readonly MockupItem[] = MARQUEE_TABS[activeTab]
  const total = items.length
  const safeIndex = wrapIndex(activeIndex, total)
  const currentItem = items[safeIndex]!
  const prevItem = items[wrapIndex(safeIndex - 1, total)]!
  const nextItem = items[wrapIndex(safeIndex + 1, total)]!

  const handleTabChange = useCallback((tabId: TabId) => {
    setActiveTab(tabId)
    setActiveIndex(0)
  }, [])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev - 1, total))
  }, [total])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev + 1, total))
  }, [total])

  const onTabKeyDown = useCallback(
    (e: ReactKeyboardEvent, index: number) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        handleTabChange(TABS[Math.min(index + 1, TABS.length - 1)]!.id)
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        handleTabChange(TABS[Math.max(index - 1, 0)]!.id)
      }
    },
    [handleTabChange],
  )

  useEffect(() => {
    if (!lightboxOpen) return
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen, goPrev, goNext])

  return (
    <section
      className="relative overflow-hidden border-y border-slate-100 bg-gradient-to-b from-slate-50/80 via-white to-slate-50/80 py-16 sm:py-24"
      aria-label="Inside the app"
    >
      {/* Decorative gradient orbs */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-primary/8 blur-[110px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-violet-500/8 blur-[110px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block rounded-full bg-primary/8 px-3.5 py-1 font-sans text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Live Showcase
          </span>
          <h2 className="mt-3 font-heading text-3xl font-normal tracking-wide text-slate-900 sm:text-4xl">
            Inside the App
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-sans text-base text-slate-600 sm:text-lg">
            Explore shared flows, job seeker journeys, and the company
            experience. Click any screen to inspect it up close.
          </p>
        </motion.div>

        {/* Segmented Tabs */}
        <div
          className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/80 p-1.5 shadow-inner"
          role="tablist"
          aria-label="Showcase category"
        >
          {TABS.map((tab, index) => {
            const selected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                id={`showcase-tab-${tab.id}`}
                aria-controls={`showcase-panel-${tab.id}`}
                onClick={() => handleTabChange(tab.id)}
                onKeyDown={(e) => onTabKeyDown(e, index)}
                className={`relative z-10 rounded-full px-5 py-2 font-sans text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-6 sm:text-base ${
                  selected ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="showcase-tab-glow"
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-[0_4px_20px_-4px_rgba(37,99,235,0.55)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Interactive Spotlight Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id={`showcase-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`showcase-tab-${activeTab}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12"
          >
            <div className="relative mx-auto flex max-w-4xl items-center justify-center">
              {/* Left Navigation Arrow */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screen"
                className="absolute left-0 z-30 flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:border-primary/40 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:left-2"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>

              {/* Stage: Prev / Active / Next */}
              <div className="flex w-full items-center justify-center gap-4 px-12 sm:gap-8 sm:px-16">
                {/* Left Neighbor */}
                {total > 2 && (
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={`View previous: ${prevItem.caption}`}
                    className="hidden shrink-0 scale-[0.82] opacity-50 transition-all duration-300 hover:scale-[0.86] hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:block"
                  >
                    <PhoneFrame size="md">
                      <img
                        src={prevItem.src}
                        alt={prevItem.alt}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                      />
                    </PhoneFrame>
                  </button>
                )}

                {/* Center Active Spotlight */}
                <div className="relative z-20 flex flex-col items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentItem.src}
                      initial={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }
                      }
                      animate={
                        reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }
                      }
                      exit={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }
                      }
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="relative"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`Zoom in on ${currentItem.caption}`}
                        className="group relative block rounded-[2.6rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      >
                        <PhoneFrame size="lg" glow>
                          <img
                            src={currentItem.src}
                            alt={currentItem.alt}
                            className="h-full w-full object-cover object-top"
                            decoding="async"
                          />
                        </PhoneFrame>
                        <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1.5 font-sans text-xs font-medium text-white opacity-0 shadow-md backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                          <ZoomIn className="size-3.5" aria-hidden />
                          Zoom
                        </span>
                      </button>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right Neighbor */}
                {total > 1 && (
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={`View next: ${nextItem.caption}`}
                    className="hidden shrink-0 scale-[0.82] opacity-50 transition-all duration-300 hover:scale-[0.86] hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:block"
                  >
                    <PhoneFrame size="md">
                      <img
                        src={nextItem.src}
                        alt={nextItem.alt}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                      />
                    </PhoneFrame>
                  </button>
                )}
              </div>

              {/* Right Navigation Arrow */}
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screen"
                className="absolute right-0 z-30 flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:border-primary/40 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:right-2"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>

            {/* Active Screen Caption & Counter */}
            <div className="mx-auto mt-7 max-w-md">
              <div className="flex items-center justify-center gap-2.5">
                <h3 className="font-heading text-xl font-normal tracking-wide text-slate-900 sm:text-2xl">
                  {currentItem.caption}
                </h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-sans text-xs font-semibold text-slate-600">
                  {safeIndex + 1} / {total}
                </span>
              </div>
              {currentItem.detail && (
                <p className="mt-1.5 font-sans text-sm text-slate-600 sm:text-base">
                  {currentItem.detail}
                </p>
              )}
            </div>

            {/* Dot / Progress Indicators */}
            <div
              className="mx-auto mt-6 flex max-w-lg flex-wrap items-center justify-center gap-1.5"
              role="group"
              aria-label="Screen indicators"
            >
              {items.map((item, idx) => {
                const isActive = idx === safeIndex
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to ${item.caption} (${idx + 1} of ${total})`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? 'w-6 bg-primary'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Click-to-Zoom Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${currentItem.caption} preview`}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-md flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="absolute -top-2 right-0 z-10 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="size-5" aria-hidden />
              </button>

              <div className="flex items-center gap-3 sm:gap-5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screen"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>

                <div className="max-h-[75vh] overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl">
                  <img
                    src={currentItem.src}
                    alt={currentItem.alt}
                    className="max-h-[75vh] w-auto object-contain"
                  />
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screen"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </div>

              <div className="mt-4 text-center text-white">
                <p className="font-heading text-lg tracking-wide">
                  {currentItem.caption}{' '}
                  <span className="font-sans text-xs text-slate-400">
                    ({safeIndex + 1}/{total})
                  </span>
                </p>
                {currentItem.detail && (
                  <p className="mt-1 font-sans text-sm text-slate-300">
                    {currentItem.detail}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
