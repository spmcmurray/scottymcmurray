'use client'

import { useEffect, useState } from 'react'
import styles from './SemanticLayerDemo.module.css'

type DemoQuestion = {
  department: string
  question: string
  context: string
  semantic: string
  answer: string
}

const questions: DemoQuestion[] = [
  {
    department: 'Sales',
    question: "What's our win rate on quotes over $50k this quarter?",
    context:
      '"Win rate" means won ÷ (won + lost), not won ÷ everything touched, so stalled quotes don’t quietly drag the number down.',
    semantic: 'Pulls Sales.WinRate, filtered to Quote Value > $50,000, Quarter = current.',
    answer: '38% win rate on quotes over $50k this quarter, up from 31% last quarter.',
  },
  {
    department: 'Operations',
    question: 'Which product line has the worst on-time delivery this month?',
    context:
      '"On-time" means delivered inside the customer’s requested window, not just shipped on schedule.',
    semantic: 'Pulls Operations.OnTimeDeliveryRate by Product Line, Month = current.',
    answer: 'Framing accessories, at 81% on-time, against a company average of 94%.',
  },
  {
    department: 'Finance',
    question: "What's our gross margin trend by region this year?",
    context:
      '"Gross margin" is (Revenue − COGS) ÷ Revenue, computed at the invoice line, not estimated at the order level.',
    semantic: 'Pulls Finance.GrossMarginPct by Region, trended by month for the current year.',
    answer: 'Up in the Northeast and Midwest. Down two points in the Southeast, mostly steel cost increases.',
  },
  {
    department: 'HR',
    question: 'How is retention looking for employees hired in the last 2 years?',
    context: '"Retention" is still-employed ÷ hired-in-window, excluding seasonal and temp roles.',
    semantic: 'Pulls HR.RetentionRate, with Hire Date Window = last 24 months.',
    answer: '86% retention for that cohort, 4 points above the 3-year average.',
  },
]

export default function SemanticLayerDemo() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [revealStep, setRevealStep] = useState(0)

  useEffect(() => {
    if (activeIndex === null) return
    setRevealStep(0)
    const timers = [1, 2, 3].map((step) => setTimeout(() => setRevealStep(step), step * 650))
    return () => timers.forEach(clearTimeout)
  }, [activeIndex])

  const active = activeIndex === null ? null : questions[activeIndex]

  return (
    <div className={styles.demo}>
      <div className={styles.questionRow}>
        {questions.map((q, index) => (
          <button
            key={q.question}
            type="button"
            className={`${styles.questionChip} ${activeIndex === index ? styles.active : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            <span className={styles.chipDept}>{q.department}</span>
            {q.question}
          </button>
        ))}
      </div>

      {active ? (
        <div className={styles.steps}>
          <div className={`${styles.step} ${revealStep >= 1 ? styles.stepIn : ''}`}>
            <span className={styles.stepLabel}>Context Layer</span>
            <p>{active.context}</p>
          </div>
          <div className={`${styles.step} ${revealStep >= 2 ? styles.stepIn : ''}`}>
            <span className={styles.stepLabel}>Semantic Layer</span>
            <p>{active.semantic}</p>
          </div>
          <div className={`${styles.step} ${styles.stepAnswer} ${revealStep >= 3 ? styles.stepIn : ''}`}>
            <span className={styles.stepLabel}>Answer</span>
            <p>{active.answer}</p>
          </div>
        </div>
      ) : (
        <p className={styles.placeholder}>Pick a question above to watch it resolve.</p>
      )}

      <p className={styles.disclaimer}>Simplified for illustration. Not real company data.</p>
    </div>
  )
}
