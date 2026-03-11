import useReveal from '../../hooks/useReveal'
import { personal, skills, aboutCards } from '../../data/personal'
import styles from './About.module.css'

export default function About() {
  const textRef  = useReveal()
  const cardsRef = useReveal()

  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>

          {/* ── Left: bio ─────────────────────────────────── */}
          <div ref={textRef} className={`reveal ${styles.text}`}>
            <div className="section-label">About Me</div>
            <h2 className="section-title">
              Turning ideas into<br />intelligent systems
            </h2>

            {personal.bio.map((para, i) => (
              <p key={i} className={styles.para}>{para}</p>
            ))}

            <div className={styles.chips}>
              {skills.map(skill => (
                <span key={skill} className="chip">{skill}</span>
              ))}
            </div>
          </div>

          {/* ── Right: cards ──────────────────────────────── */}
          <div ref={cardsRef} className={`reveal reveal-d2 ${styles.cards}`}>
            {aboutCards.map(({ icon, title, body }) => (
              <div key={title} className={styles.card}>
                <div className={styles.cardIcon}>{icon}</div>
                <div>
                  <h4 className={styles.cardTitle}>{title}</h4>
                  <p  className={styles.cardBody}>{body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
