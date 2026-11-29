'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import styles from './SemanticLayerDemo.module.css'
import { LineIcon, type LineIconName } from '@/components/Icons'

type DemoQuestion = {
  department: string
  icon: LineIconName
  question: string
  context: string
  semantic: string
  answer: string
}

const questions: DemoQuestion[] = [
  {
    department: 'Sales',
    icon: 'target',
    question: "What's our win rate on quotes over $50k this quarter?",
    context:
      '"Win rate" means won ÷ (won + lost), not won ÷ everything touched, so stalled quotes don’t quietly drag the number down.',
    semantic: 'Pulls Sales.WinRate, filtered to Quote Value > $50,000, Quarter = current.',
    answer: '38% win rate on quotes over $50k this quarter, up from 31% last quarter.',
  },
  {
    department: 'Operations',
    icon: 'clipboard',
    question: 'Which warehouse has the worst on-time delivery this month?',
    context:
      '"On-time" means delivered inside the customer’s requested window, not just shipped on schedule.',
    semantic: 'Pulls Operations.OnTimeDeliveryRate by Warehouse, Month = current.',
    answer: 'The Central warehouse, at 81% on-time, against a company average of 94%.',
  },
  {
    department: 'Finance',
    icon: 'chart',
    question: "What's our gross margin trend by region this year?",
    context:
      '"Gross margin" is (Revenue − COGS) ÷ Revenue, computed at the invoice line, not estimated at the order level.',
    semantic: 'Pulls Finance.GrossMarginPct by Region, trended by month for the current year.',
    answer: 'Up in the Northeast and Midwest. Down two points in the Southeast, mostly from higher freight costs.',
  },
  {
    department: 'HR',
    icon: 'person',
    question: 'How is retention looking for employees hired in the last 2 years?',
    context: '"Retention" is still-employed ÷ hired-in-window, excluding seasonal and temp roles.',
    semantic: 'Pulls HR.RetentionRate, with Hire Date Window = last 24 months.',
    answer: '86% retention for that cohort, 4 points above the 3-year average.',
  },
]

const stepLabels = ['Context Layer', 'Semantic Layer', 'Answer'] as const
const STEP_DURATION = 2400

const easeOutExpo = [0.16, 1, 0.3, 1] as const

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function SemanticLayerDemo() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [step, setStep] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    if (step >= stepLabels.length - 1) return
    const timer = setTimeout(() => setStep((s) => s + 1), STEP_DURATION)
    return () => clearTimeout(timer)
  }, [step, activeIndex])

  useEffect(() => {
    cardRefs.current[activeIndex]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [activeIndex])

  const selectQuestion = (index: number) => {
    setActiveIndex(index)
    setStep(0)
  }

  const active = questions[activeIndex]
  const stepText = [active.context, active.semantic, active.answer][step]

  return (
    <div className={styles.demo}>
      <div className={styles.carouselRow}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => selectQuestion((activeIndex - 1 + questions.length) % questions.length)}
          aria-label="Previous question"
        >
          <ChevronIcon direction="left" />
        </button>

        <div className={styles.carousel} ref={trackRef}>
          {questions.map((q, index) => (
            <motion.button
              key={q.question}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              type="button"
              className={`${styles.card} ${index === activeIndex ? styles.cardActive : ''}`}
              onClick={() => selectQuestion(index)}
              whileTap={{ scale: 0.96 }}
              animate={{ scale: index === activeIndex ? 1 : 0.94, opacity: index === activeIndex ? 1 : 0.6 }}
              transition={{ duration: 0.4, ease: easeOutExpo }}
            >
              <span className={styles.cardIcon}>
                <LineIcon name={q.icon} />
              </span>
              <span className={styles.chipDept}>{q.department}</span>
              <span className={styles.cardQuestion}>{q.question}</span>
            </motion.button>
          ))}
        </div>

        <button
          type="button"
          className={styles.arrow}
          onClick={() => selectQuestion((activeIndex + 1) % questions.length)}
          aria-label="Next question"
        >
          <ChevronIcon direction="right" />
        </button>
      </div>

      <div className={styles.dots}>
        {questions.map((q, index) => (
          <button
            key={q.question}
            type="button"
            className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ''}`}
            onClick={() => selectQuestion(index)}
            aria-label={`Show the ${q.department} question`}
          />
        ))}
      </div>

      <div className={styles.panelWrap}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeIndex}-${step}`}
            className={`${styles.panel} ${step === stepLabels.length - 1 ? styles.panelAnswer : ''}`}
            initial={{ opacity: 0, x: 48, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -48, scale: 0.96 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
          >
            <span className={styles.stepLabel}>{stepLabels[step]}</span>
            <p>{stepText}</p>
          </motion.div>
        </AnimatePresence>

        <div className={styles.stepDots}>
          {stepLabels.map((label, index) => (
            <button
              key={label}
              type="button"
              className={styles.stepDotTrack}
              onClick={() => setStep(index)}
              aria-label={`Jump to ${label}`}
            >
              <span className={styles.stepDotFill}>
                {index === step && (
                  <motion.span
                    key={`${activeIndex}-${step}-progress`}
                    className={styles.stepDotProgress}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{
                      duration: step === stepLabels.length - 1 ? 0.3 : STEP_DURATION / 1000,
                      ease: 'linear',
                    }}
                  />
                )}
                {index < step && <span className={styles.stepDotDone} />}
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className={styles.disclaimer}>Simplified for illustration. Not real company data.</p>
    </div>
  )
}
