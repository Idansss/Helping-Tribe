import { Ear, Globe2, HeartHandshake, ShieldCheck } from 'lucide-react'

const principles = [
  {
    icon: Ear,
    title: 'Listen with intention',
    text: 'Make room for another person’s experience, and learn how to respond with care.',
  },
  {
    icon: ShieldCheck,
    title: 'Practise with integrity',
    text: 'Build an understanding of ethics, boundaries, safeguarding and referral.',
  },
  {
    icon: Globe2,
    title: 'Understand the context',
    text: 'Explore helping skills through Nigerian and African community contexts.',
  },
]
export function WhySection() {
  return (
    <section id="about" className="ht-about ht-section">
      <div className="ht-section-heading" data-reveal="heading">
        <p className="ht-kicker">A SCHOOL FOR HUMAN CONNECTION</p>
        <h2>
          Care grows
          <br />
          <em>with knowledge.</em>
        </h2>
      </div>
      <div className="ht-about-content" data-reveal>
        <p className="ht-lead">
          You already know what it means to care. This is a place to turn that
          intention into a more thoughtful, grounded helping practice.
        </p>
        <p>
          The Helping Tribe brings counselling and positive psychology into a
          guided learning experience. Develop practical skills, reflect on your
          own growth, and learn alongside people who want to make a difference
          in their communities.
        </p>
        <div className="ht-principles">
          {principles.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon size={21} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
        <span className="ht-about-note">
          <HeartHandshake size={16} aria-hidden="true" />
          Learning with care, for the people around you.
        </span>
      </div>
    </section>
  )
}
