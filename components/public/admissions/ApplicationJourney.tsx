import { cn } from '@/lib/utils/cn'

const STEPS = [
  { number: '01', title: 'Apply', description: 'Submit your application securely.' },
  { number: '02', title: 'Review', description: 'The admissions team reviews your information.' },
  { number: '03', title: 'Onboard', description: 'Approved learners complete payment and receive access.' },
] as const

export function ApplicationJourney({ className }: { className?: string }) {
  return <section className={cn('application-journey', className)} aria-labelledby="application-journey-heading">
    <h2 id="application-journey-heading">A clear path <em>to your next chapter.</em></h2>
    <p>A clear three-stage path from application to learner access. Approval is not guaranteed.</p>
    <ol>{STEPS.map(({number,title,description}) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
  </section>
}
