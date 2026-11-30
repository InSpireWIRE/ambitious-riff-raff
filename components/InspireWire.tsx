'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const phases = ['Gather', 'Log', 'Shape', 'Test', 'Finish', 'Launch']

export default function InspireWire() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.06,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  }

  const linkClass =
    'inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline'

  return (
    <section id="inspirewire" className="py-32 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start"
        >
          <div className="space-y-10">
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold tracking-widest uppercase">
                !nSpireWIRE | Story Pipeline
              </span>
              <span className="inline-block rounded-full border px-3 py-1 text-xs font-medium tracking-widest uppercase">
                In Development
              </span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="font-serif font-semibold text-5xl lg:text-6xl leading-tight tracking-tight"
            >
              We bring the tools. You bring the spark.
            </motion.h2>

            <div className="space-y-4">
              <motion.p variants={itemVariants} className="text-muted leading-[1.65] max-w-2xl">
                !nSpireWIRE builds AI-powered tools designed to amplify human creativity, not replace it.
              </motion.p>

              <motion.p variants={itemVariants} className="text-muted leading-[1.65] max-w-2xl">
                Built by an industry professional for executive producers, development executives and story producers, Story Pipeline tackles a fundamental industry challenge: how do you accelerate story development and get from concept to pitch faster without compromising creative integrity?
              </motion.p>
            </div>

            <motion.div variants={itemVariants}>
              <p className="text-xs font-medium tracking-widest uppercase mb-4">
                Six phases
              </p>
              <ol className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {phases.map((phase, i) => (
                  <li
                    key={phase}
                    className="bg-surface rounded-2xl border border-muted/20 p-5 space-y-1"
                  >
                    <p className="text-muted text-sm">{i + 1}</p>
                    <p className="font-serif font-semibold text-xl leading-tight">{phase}</p>
                  </li>
                ))}
              </ol>
              <p className="text-muted leading-[1.65] max-w-2xl mt-6">
                Integrated phases. One continuous creative workflow. AI suggests. You decide. !nSpireWIRE SP is designed so that your finished episodes shape how it drafts the next one, with every lesson yours to keep or strike.
              </p>
            </motion.div>

            <motion.a
              variants={itemVariants}
              href="https://inspirewire.me"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <span>Visit inspirewire.me</span>
              <span aria-hidden="true">→</span>
            </motion.a>
          </div>

          <div className="space-y-10">
            <motion.p
              variants={itemVariants}
              className="text-sm font-semibold tracking-widest uppercase"
            >
              Innovation + Integrity
            </motion.p>

            <motion.h3
              variants={itemVariants}
              className="font-serif font-semibold text-3xl lg:text-4xl leading-tight tracking-tight"
            >
              Innovation means nothing if the integrity of the art is left behind.
            </motion.h3>

            <motion.p variants={itemVariants} className="text-lg leading-relaxed">
              Story Pipeline harnesses AI to uncover hidden connections, surface storytelling opportunities and unlock the creative potential within your material — while keeping you in creative control.
            </motion.p>

            <motion.p variants={itemVariants} className="text-muted leading-[1.65] max-w-2xl">
              Story Pipeline is currently in development, with an initial focus on true-crime storytelling and ambitions that extend across unscripted entertainment.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col items-start gap-3.5">
              <a
                href="https://inspirewire.me/#launch"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <span>Be first to know when Story Pipeline launches</span>
                <span aria-hidden="true">→</span>
              </a>
              <a href="mailto:craig@inspirewire.me" className={linkClass}>
                <span>craig@inspirewire.me</span>
                <span aria-hidden="true">→</span>
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
