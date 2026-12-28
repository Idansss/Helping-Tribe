import Image from 'next/image'
import {
  HeartHandshake,
  MessageSquareText,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import { FACULTY } from '@/lib/faculty'

const supportPoints = [
  {
    icon: ShieldCheck,
    title: 'Ethical guidance',
    text: 'Develop a clearer understanding of safety, scope and when to refer.',
  },
  {
    icon: MessageSquareText,
    title: 'Useful feedback',
    text: 'Connect your learning with reflection, questions and practical improvement.',
  },
  {
    icon: UsersRound,
    title: 'A shared experience',
    text: 'Find space for conversation, different perspectives and peer learning.',
  },
]
export function FacultySection() {
  return (
    <section id="faculty" className="ht-support ht-section">
      <div className="ht-support-visual" data-reveal aria-hidden="true">
        <div className="ht-support-ring" />
        <div className="ht-support-ring ht-support-ring-outer" />
        <div className="ht-support-centre">
          <HeartHandshake size={34} />
          <span>You belong here.</span>
        </div>
        <span className="ht-support-orbit ht-support-orbit-one">
          <UsersRound size={20} />
          Peers
        </span>
        <span className="ht-support-orbit ht-support-orbit-two">
          <MessageSquareText size={20} />
          Facilitators
        </span>
        <span className="ht-support-orbit ht-support-orbit-three">
          <ShieldCheck size={20} />
          Guidance
        </span>
      </div>
      <div className="ht-support-copy" data-reveal="heading">
        <p className="ht-kicker">A COMMUNITY AROUND YOU</p>
        <h2>
          Your learning.
          <br />
          <em>Our shared journey.</em>
        </h2>
        <p>
          Space to ask. People to learn with. A programme experience built
          around guided practice and human connection.
        </p>
        <div className="ht-support-points">
          {supportPoints.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon size={19} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      {FACULTY.length > 0 && (
        <ul className="ht-faculty-list">
          {FACULTY.map((person) => (
            <li key={person.name}>
              <div>
                <Image
                  src={person.photo}
                  alt=""
                  fill
                  sizes="(min-width:819px) 28vw, 90vw"
                  className="ht-faculty-photo"
                />
              </div>
              <h3>{person.name}</h3>
              <p>
                {person.credentials} · {person.role}
              </p>
              <p>{person.bio}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
