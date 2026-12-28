import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Disclosure } from './Disclosure'
import { JsonLd } from '@/components/json-ld'
import { FAQS } from '@/lib/brand/faq'
import { faqJsonLd } from '@/lib/brand/structured-data'

export function FAQSection() {
  return (
    <section id="faq" className="ht-faq ht-section">
      <JsonLd data={faqJsonLd()} />
      <div data-reveal="heading">
        <p className="ht-kicker">A LITTLE CLARITY</p>
        <h2>
          Good questions.
          <br />
          <em>Clear answers.</em>
        </h2>
        <p>Get to know the programme before taking your next step.</p>
        <Link href="/contact" className="ht-text-link">
          Have another question?
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="ht-faq-list" data-reveal>
        {FAQS.map((faq) => (
          <Disclosure
            key={faq.question}
            className="ht-faq-item"
            summaryClassName="ht-faq-summary"
            contentClassName="ht-faq-body"
            summary={<h3>{faq.question}</h3>}
          >
            {faq.answer}
          </Disclosure>
        ))}
      </div>
    </section>
  )
}
