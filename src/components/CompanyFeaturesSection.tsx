import { motion } from 'framer-motion'
import { COMPANY_FEATURES } from '../data/mockups'
import { FeatureCard } from './FeatureCard'
import { featureCardItemVariants } from './featureMotion'
import {
  featureHeadingVariants,
  featureListVariants,
} from './featureSectionMotion'
import { TiltScreenshot } from './TiltScreenshot'

export function CompanyFeaturesSection() {
  const { discovery, profiles, workspace } = COMPANY_FEATURES

  return (
    <section
      id="company-features"
      className="scroll-mt-24 bg-slate-50 py-20 sm:py-24"
      aria-labelledby="company-features-heading"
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
            id="company-features-heading"
            className="font-heading text-3xl font-normal tracking-wide text-slate-900 sm:text-4xl"
          >
            Powering Forward Thinking Companies
          </h2>
          <p className="mt-3 font-sans text-lg text-slate-600">
            Filter across 17 job categories, discover Crown ranked candidates,
            inspect CVs instantly, and manage your saved talent shortlist.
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
            title={discovery.title}
            eyebrow={discovery.eyebrow}
            description={discovery.description}
            highlights={discovery.highlights}
          >
            {discovery.screens.map((screen) => (
              <TiltScreenshot
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
              />
            ))}
          </FeatureCard>

          <FeatureCard
            variants={featureCardItemVariants}
            title={profiles.title}
            eyebrow={profiles.eyebrow}
            reverse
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
            variants={featureCardItemVariants}
            title={workspace.title}
            eyebrow={workspace.eyebrow}
            description={workspace.description}
            highlights={workspace.highlights}
          >
            {workspace.screens.map((screen) => (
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
