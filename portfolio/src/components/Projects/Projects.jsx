import useReveal from '../../hooks/useReveal'
import { projects } from '../../data/projects'
import ProjectCard from './ProjectCard'
import styles from './Projects.module.css'

export default function Projects() {
  const headRef = useReveal()

  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <div ref={headRef} className="reveal">
          <div className="section-label">Featured Work</div>
          <h2 className="section-title">Projects I've Built</h2>
          <p className="section-subtitle">
            A selection of projects showcasing my skills in AI, computer vision,
            and machine learning — click any card for the full breakdown.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={i * 0.12}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
