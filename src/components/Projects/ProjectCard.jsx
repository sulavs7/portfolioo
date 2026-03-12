import { useEffect, useRef } from "react";
import { useModal } from "../../App";
import styles from "./ProjectCard.module.css";

const tagColorMap = {
  purple: styles.tagPurple,
  pink: styles.tagPink,
  teal: styles.tagTeal,
};

export default function ProjectCard({ project, delay = 0 }) {
  const { openModal } = useModal();
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`${styles.card} reveal`}
      style={{ transitionDelay: `${delay}s` }}
      onClick={() => openModal(project)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.title}`}
      onKeyDown={(e) => e.key === "Enter" && openModal(project)}
    >
      <div className={styles.thumb}>
        <div
          className={styles.thumbBg}
          style={{ background: project.thumb.gradient }}
        />
        <div className={styles.thumbIcon}>{project.thumb.icon}</div>
      </div>

      <div className={styles.body}>
        <div className={styles.tags}>
          {project.tags.map(({ label, color }) => (
            <span
              key={label}
              className={`${styles.tag} ${tagColorMap[color] ?? ""}`}
            >
              {label}
            </span>
          ))}
        </div>

        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.excerpt}>{project.excerpt}</p>

        <div className={styles.footer}>
          <span className={styles.more}>View Details →</span>
          <span className={styles.year}>{project.year}</span>
        </div>
      </div>
    </article>
  );
}
