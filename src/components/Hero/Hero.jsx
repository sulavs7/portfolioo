import { personal } from "../../data/personal";
import styles from "./Hero.module.css";

export default function Hero() {
  const handleDownloadCV = (e) => {
    e.preventDefault();
    const a = document.createElement("a");
    a.href = personal.cvFile;
    a.download = "YourName_CV.pdf";
    a.click();
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        {/* ── Left: text ───────────────────────────────────── */}
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span className={styles.dot} />
            Available for opportunities
          </div>

          <h1 className={styles.name}>
            Hi, I'm{" "}
            <span className={`${styles.nameHighlight} gradient-text`}>
              {personal.name}
            </span>
          </h1>

          <p className={styles.role}>
            {personal.role} &amp;{" "}
            <span className={styles.roleAccent}>{personal.roleAccent}</span>
          </p>

          <p className={styles.desc}>{personal.tagline}</p>

          <div className={styles.cta}>
            <a
              href={personal.cvFile}
              className="btn-primary"
              onClick={handleDownloadCV}
            >
              <span>⬇</span> Download CV
            </a>
            <a href="#contact" className="btn-secondary">
              <span>✉</span> Contact Me
            </a>
            <a href="#projects" className="btn-outline">
              <span>🚀</span> Explore Projects
            </a>
          </div>

          <div className={styles.stats}>
            {personal.stats.map(({ num, label }) => (
              <div key={label} className={styles.stat}>
                <span className={`${styles.statNum} gradient-text`}>{num}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: image ─────────────────────────────────── */}
        <div className={styles.imageWrap}>
          <div className={styles.imageOuter}>
            <div className={styles.ring1} />
            <div className={styles.ring2} />

            {/* ── Replace this div with an <img> once you have a photo ── */}
            <div className={styles.avatar}>{personal.initials}</div>

            <img
              src="/photo.jpg"
              alt={personal.name}
              className={styles.photo}
            />

            <div className={`${styles.badge} ${styles.badge1}`}>
              <span>🧠</span>
              <div>
                <strong>NeRF</strong>
                <small>3D Synthesis</small>
              </div>
            </div>

            <div className={`${styles.badge} ${styles.badge2}`}>
              <span>🔐</span>
              <div>
                <strong>ML</strong>
                <small>Fraud Detection</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
