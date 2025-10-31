import { useState } from 'react'

type AccordionItem = {
  question: string
  answer: string
}

type AccordionProps = {
  items: AccordionItem[]
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            overflow: 'hidden',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onClick={() => toggleItem(index)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              toggleItem(index)
            }
          }}
          tabIndex={0}
          role="button"
          aria-expanded={openIndex === index}
        >
          <div
            style={{
              padding: '1.25rem 1.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: openIndex === index ? 'rgba(37, 99, 235, 0.1)' : 'transparent',
              transition: 'background 0.3s ease',
              userSelect: 'none'
            }}
          >
            <h3
              style={{
                margin: 0,
                color: 'var(--text-primary)',
                fontSize: '1.1rem',
                fontWeight: 600,
                flex: 1,
                paddingRight: '1rem',
                lineHeight: 1.4
              }}
            >
              {item.question}
            </h3>
            <div
              style={{
                fontSize: '1.5rem',
                color: 'var(--primary-light)',
                transition: 'transform 0.3s ease',
                transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)',
                flexShrink: 0
              }}
            >
              ▼
            </div>
          </div>
          <div
            style={{
              maxHeight: openIndex === index ? '500px' : '0',
              overflow: 'hidden',
              transition: 'max-height 0.3s ease, padding 0.3s ease',
              padding: openIndex === index ? '0 1.5rem 1.25rem 1.5rem' : '0 1.5rem',
            }}
          >
            <p
              style={{
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                margin: openIndex === index ? '1rem 0 0 0' : '0',
                fontSize: '0.95rem'
              }}
            >
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

