import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import useReveal from '../../hooks/useReveal'
import { socials, personal } from '../../data/personal'
import styles from './Contact.module.css'

/**
 * ─── EmailJS Configuration ──────────────────────────────────────
 * 1. Sign up at https://emailjs.com (free tier: 200 emails/month)
 * 2. Add a service (Gmail, Outlook, etc.)  →  copy SERVICE_ID
 * 3. Create an email template              →  copy TEMPLATE_ID
 *    Template variables available: {{from_name}}, {{from_email}},
 *    {{subject}}, {{message}}, {{reply_to}}
 * 4. Account → API Keys                   →  copy PUBLIC_KEY
 * ───────────────────────────────────────────────────────────────
 */
const EMAILJS_SERVICE_ID  = 'service_4o6a438'   // ← replace
const EMAILJS_TEMPLATE_ID = 'template_betcn4n'  // ← replace
const EMAILJS_PUBLIC_KEY  = 'DU4LMXNk00rQQFrNl'   // ← replace

const INIT_FORM = { firstName: '', lastName: '', email: '', subject: '', message: '' }

export default function Contact() {
  const infoRef = useReveal()
  const formRef = useReveal()

  const [form,    setForm]    = useState(INIT_FORM)
  const [status,  setStatus]  = useState(null)   // null | 'sending' | 'success' | 'error'
  const [errMsg,  setErrMsg]  = useState('')

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const validate = () => {
    if (!form.firstName.trim()) return 'First name is required.'
    if (!form.email.trim())     return 'Email address is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please enter a valid email.'
    if (!form.message.trim())   return 'Message cannot be empty.'
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    if (err) { setErrMsg(err); setStatus('error'); return }

    setStatus('sending')
    setErrMsg('')

    const templateParams = {
      from_name:  `${form.firstName} ${form.lastName}`.trim(),
      from_email: form.email,
      subject:    form.subject || 'Portfolio Contact',
      message:    form.message,
      reply_to:   form.email,
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm(INIT_FORM)
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus('error')
      setErrMsg('Something went wrong. Please try again or email me directly.')
    }
  }

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className="reveal">
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Let's work together</h2>
          <p className="section-subtitle">
            Have a project, opportunity, or just want to say hi?
            Drop a message — I'll get back within 24 hours.
          </p>
        </div>

        <div className={styles.grid}>

          {/* ── Info ──────────────────────────────────────── */}
          <div ref={infoRef} className={`reveal ${styles.info}`}>
            <h3 className={styles.infoTitle}>Connect with me</h3>
            <p className={styles.infoPara}>
              I'm always open to discussing new opportunities,
              research collaborations, or interesting AI/ML projects.
              Reach out through any of these platforms or use the form.
            </p>

            <div className={styles.socials}>
              {socials.map(({ id, label, url, icon, color, bg }) => (
                <a
                  key={id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.social}
                  style={{ '--hover-color': color, '--hover-bg': bg }}
                >
                  <span
                    className={styles.socialIcon}
                    dangerouslySetInnerHTML={{ __html: icon }}
                  />
                  {label}
                </a>
              ))}
            </div>

            {/* Direct email */}
            <div className={styles.directEmail}>
              <span className={styles.directLabel}>Direct email</span>
              <a href={`mailto:${personal.email}`} className={styles.email}>
                {personal.email}
              </a>
            </div>
          </div>

          {/* ── Form ──────────────────────────────────────── */}
          <div ref={formRef} className={`reveal reveal-d2 ${styles.formWrap}`}>
            <h3 className={styles.formTitle}>Send me a message</h3>
            <p className={styles.formSub}>Replies within 24 hours.</p>

            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.row}>
                <div className={styles.group}>
                  <label className={styles.label} htmlFor="firstName">First Name *</label>
                  <input
                    id="firstName" name="firstName"
                    className={styles.control}
                    placeholder="John"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.group}>
                  <label className={styles.label} htmlFor="lastName">Last Name</label>
                  <input
                    id="lastName" name="lastName"
                    className={styles.control}
                    placeholder="Doe"
                    value={form.lastName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="email">Email Address *</label>
                <input
                  id="email" name="email" type="email"
                  className={styles.control}
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="subject">Subject</label>
                <input
                  id="subject" name="subject"
                  className={styles.control}
                  placeholder="Project collaboration, Job opportunity…"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.group}>
                <label className={styles.label} htmlFor="message">Message *</label>
                <textarea
                  id="message" name="message"
                  className={`${styles.control} ${styles.textarea}`}
                  placeholder="Tell me about your project or idea…"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className={styles.submit}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? '⏳ Sending…' : '✉ Send Message'}
              </button>

              {status === 'success' && (
                <p className={`${styles.msg} ${styles.success}`}>
                  ✅ Message sent! I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className={`${styles.msg} ${styles.error}`}>
                  ⚠️ {errMsg}
                </p>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}
