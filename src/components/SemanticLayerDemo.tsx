'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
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
    department: 'Profit',
    icon: 'chart',
    question: 'Which products actually made us money last month?',
    context:
      '"Made money" means what’s left after the cost of the product and the card fees, not just the sale price.',
    semantic: 'Profit per product, after product cost and payment fees, last month.',
    answer: 'Your top three sellers made 70% of the profit. Two popular items barely broke even once fees came out.',
  },
  {
    department: 'Cash',
    icon: 'clipboard',
    question: 'Who hasn’t paid us yet, and how late are they?',
    context:
      '"Late" means past the due date on the invoice, not just unpaid. Invoices sent this week don’t count yet.',
    semantic: 'Unpaid invoices past their due date, by customer, oldest first.',
    answer: '$8,400 is overdue across six customers. Two of them make up $6,100, and both are more than 30 days late.',
  },
  {
    department: 'Customers',
    icon: 'person',
    question: 'Which regular customers haven’t been back in a while?',
    context:
      '"Regular" means someone who bought at least four times last year. "A while" is twice their usual gap between visits.',
    semantic: 'Repeat customers past twice their normal time between orders.',
    answer: '23 regulars are overdue for a visit. Together they spent about $14,000 with you last year.',
  },
  {
    department: 'Marketing',
    icon: 'target',
    question: 'Which ads brought in paying customers this quarter?',
    context:
      '"Paying customer" means someone who bought, not someone who clicked. Each sale is credited to the ad they came from.',
    semantic: 'New paying customers and revenue, by ad, this quarter.',
    answer: 'Search ads brought in 41 paying customers at about $18 each. Social ads got lots of clicks but only 6 sales.',
  },
]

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
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    cardRefs.current[activeIndex]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [activeIndex])

  const active = questions[activeIndex]
  const steps = [
    { label: 'What it knows about your business', text: active.context },
    { label: 'Which number it used', text: active.semantic },
    { label: 'Answer', text: active.answer, isAnswer: true },
  ]

  return (
    <div className={styles.demo}>
      <div className={styles.carouselRow}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => setActiveIndex((activeIndex - 1 + questions.length) % questions.length)}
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
              onClick={() => setActiveIndex(index)}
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
          onClick={() => setActiveIndex((activeIndex + 1) % questions.length)}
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
            onClick={() => setActiveIndex(index)}
            aria-label={`Show the ${q.department} question`}
          />
        ))}
      </div>

      <div className={styles.panelStack}>
        {steps.map((s, index) => (
          <motion.div
            key={`${active.question}-${s.label}`}
            className={`${styles.panel} ${s.isAnswer ? styles.panelAnswer : ''}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOutExpo, delay: index * 0.1 }}
          >
            <span className={styles.stepLabel}>{s.label}</span>
            <p>{s.text}</p>
          </motion.div>
        ))}
      </div>

      <p className={styles.disclaimer}>Simplified for illustration. Not real company data.</p>
    </div>
  )
}
