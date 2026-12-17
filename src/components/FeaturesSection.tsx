import { motion } from 'framer-motion'
import { JOB_SEEKER_FEATURES } from '../data/mockups'
import { FeatureCard } from './FeatureCard'
import { featureCardItemVariants } from './featureMotion'
import {
  featureHeadingVariants,
  featureListVariants,
} from './featureSectionMotion'
import { TiltScreenshot } from './TiltScreenshot'

export function FeaturesSection() {
  const { profiles, gamification, store, viewsAndUx } = JOB_SEEKER_FEATURES

  return (
    <section
      id="features"
      className="scroll-mt-24 bg-slate-50 py-20 sm:py-24"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={featureHeadingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2
            id="features-heading"
            className="font-heading text-3xl font-normal tracking-wide text-slate-900 sm:text-4xl"
          >
            Built for Ambitious Talent
          </h2>
          <p className="mt-3 font-sans text-lg text-slate-600">
            Structured profiles, server synced daily mini games, Profile Crowns,
            Pixel Pets, and real time company view alerts.
          </p>
        </motion.div>

        <motion.div
          className="space-y-10"
          variants={featureListVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <FeatureCard
            variants={featureCardItemVariants}
            title={profiles.title}
            eyebrow={profiles.eyebrow}
            description={profiles.description}
            highlights={profiles.highlights}
          >
            {profiles.screens.map((screen) => (
              <TiltScreenshot
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
              />
            ))}
          </FeatureCard>

          <FeatureCard
            id="gamification"
            variants={featureCardItemVariants}
            title={gamification.title}
            eyebrow={gamification.eyebrow}
            reverse
            description={gamification.description}
            highlights={gamification.highlights}
          >
            {gamification.screens.map((screen) => (
              <TiltScreenshot
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
              />
            ))}
          </FeatureCard>

          <FeatureCard
            variants={featureCardItemVariants}
            title={store.title}
            eyebrow={store.eyebrow}
            description={store.description}
            highlights={store.highlights}
          >
            {store.screens.map((screen) => (
              <TiltScreenshot
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
              />
            ))}
          </FeatureCard>

          <FeatureCard
            variants={featureCardItemVariants}
            title={viewsAndUx.title}
            eyebrow={viewsAndUx.eyebrow}
            reverse
            description={viewsAndUx.description}
            highlights={viewsAndUx.highlights}
          >
            {viewsAndUx.screens.map((screen) => (
              <TiltScreenshot
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
              />
            ))}
          </FeatureCard>
        </motion.div>
      </div>
    </section>
  )
}
