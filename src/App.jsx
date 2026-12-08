import { useEffect, useState } from 'react'
import { AnimatePresence, animate, motion, MotionConfig, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import AOS from 'aos'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Mail,
  Menu,
  Moon,
  PlugZap,
  Send,
  Sparkles,
  Sun,
  X,
  Workflow,
} from 'lucide-react'
import {
  SiClaude,
  SiCursor,
  SiFigma,
  SiFramer,
  SiGithub,
  SiGithubcopilot,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'
import 'aos/dist/aos.css'
import './App.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

const skills = [
  { name: 'React', group: 'Frontend', icon: SiReact, color: '#61dafb' },
  { name: 'TypeScript', group: 'Frontend', icon: SiTypescript, color: '#3178c6' },
  { name: 'Next.js', group: 'Frontend', icon: SiNextdotjs, color: 'currentColor' },
  { name: 'Tailwind CSS', group: 'Frontend', icon: SiTailwindcss, color: '#38bdf8' },
  { name: 'JavaScript', group: 'Frontend', icon: SiJavascript, color: '#f7df1e' },
  { name: 'Node.js', group: 'Backend', icon: SiNodedotjs, color: '#5fa04e' },
  { name: 'PostgreSQL', group: 'Backend', icon: SiPostgresql, color: '#4169e1' },
  { name: 'Figma', group: 'Design', icon: SiFigma, color: '#f24e1e' },
  { name: 'Framer Motion', group: 'Design', icon: SiFramer, color: '#a855f7' },
  { name: 'Vite', group: 'Tools', icon: SiVite, color: '#a78bfa' },
]

const aiTools = [
  { name: 'Cursor', group: 'AI coding editor', icon: SiCursor, color: 'var(--ink)' },
  { name: 'GitHub Copilot', group: 'AI coding assistant', icon: SiGithubcopilot, color: '#7fae88' },
  { name: 'Claude', group: 'AI assistant', icon: SiClaude, color: '#d97757' },
  { name: 'Agentic workflows', group: 'Multi-step automation', icon: Workflow, color: 'var(--accent)' },
  { name: 'ACP connection', group: 'Agent Client Protocol', icon: PlugZap, color: '#4d9b8b' },
]

const certificates = [
  {
    issuer: 'Meta',
    title: 'Advanced React',
    year: '2024',
    mark: 'M',
    tone: 'lavender',
    detail: 'Components, hooks, and modern React patterns',
  },
  {
    issuer: 'freeCodeCamp',
    title: 'JavaScript Algorithms',
    year: '2023',
    mark: 'ƒ',
    tone: 'peach',
    detail: 'Algorithms, data structures, and problem solving',
  },
  {
    issuer: 'Google',
    title: 'UX Design Foundations',
    year: '2023',
    mark: 'G',
    tone: 'mint',
    detail: 'Research-led design and accessible experiences',
  },
]

const projects = [
  {
    number: '01',
    name: 'Northstar',
    type: 'Web app',
    category: 'Product',
    description:
      'A calm, focused project space that helps small teams turn big ideas into their next clear step.',
    stack: ['React', 'TypeScript', 'PostgreSQL'],
    tone: 'northstar',
    symbol: 'N',
    href: 'https://example.com',
  },
  {
    number: '02',
    name: 'Sunday Studio',
    type: 'E-commerce',
    category: 'Websites',
    description:
      'A warm, editorial storefront for thoughtful objects, built to make browsing feel like a slow Sunday.',
    stack: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    tone: 'sunday',
    symbol: 'S',
    href: 'https://example.com',
  },
  {
    number: '03',
    name: 'Fieldnotes',
    type: 'Mobile-first',
    category: 'Product',
    description:
      'A pocket-sized journal for capturing tiny observations and finding patterns in everyday life.',
    stack: ['React', 'Vite', 'Node.js'],
    tone: 'fieldnotes',
    symbol: 'f.',
    href: 'https://example.com',
  },
]

const filters = ['All work', 'Product', 'Websites']

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <motion.div
      className={`section-heading ${light ? 'section-heading-light' : ''}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  )
}

function StatCounter({ value, label, suffix = '' }) {
  const shouldReduceMotion = useReducedMotion()
  const count = useMotionValue(shouldReduceMotion ? value : 0)
  const [displayValue, setDisplayValue] = useState(
    String(shouldReduceMotion ? value : 0).padStart(value < 10 ? 2 : 1, '0'),
  )

  useMotionValueEvent(count, 'change', (current) => {
    setDisplayValue(String(Math.round(current)).padStart(value < 10 ? 2 : 1, '0'))
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.7 }}
      transition={{ duration: 0.45 }}
    >
      <motion.span
        className="stat-count"
        aria-label={`${value}${suffix}`}
        onViewportEnter={() => {
          if (shouldReduceMotion) {
            count.set(value)
          } else {
            animate(count, value, { duration: 1.1, ease: 'easeOut' })
          }
        }}
      >
        {displayValue}<span>{suffix}</span>
      </motion.span>
      <small>{label}</small>
    </motion.div>
  )
}

function App() {
  const [year] = useState(() => new Date().getFullYear())
  const { scrollYProgress } = useScroll()
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  })
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All work')
  const [formSent, setFormSent] = useState(false)
  const visibleProjects =
    filter === 'All work' ? projects : projects.filter((project) => project.category === filter)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Theme still works for this visit if storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    AOS.init({ duration: 650, easing: 'ease-out-cubic', once: true, offset: 75 })
  }, [])

  const toggleTheme = () => setTheme((current) => (current === 'light' ? 'dark' : 'light'))

  function handleSubmit(event) {
    event.preventDefault()
    setFormSent(true)
    event.currentTarget.reset()
  }

  return (
    <MotionConfig reducedMotion="user">
      <header className="site-header">
        <motion.div className="scroll-progress" style={{ scaleX: scrollProgress }} />
        <nav className="nav-shell mx-auto flex w-full max-w-6xl items-center justify-between" aria-label="Main navigation">
          <a className="wordmark" href="#home" aria-label="Sagar Kumar Behera, home">
            Sagar<span>.</span>
          </a>
          <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
            {links.map((link) => (
              <a href={link.href} key={link.label} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid mx-auto grid w-full max-w-6xl items-center">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            >
              <motion.div variants={reveal} className="availability">
                <span className="availability-dot" /> Available for select projects
              </motion.div>
              <motion.h1 variants={reveal}>
                Thoughtful digital
                <br />
                <span>experiences</span> for
                <br />
                a better web.
              </motion.h1>
              <motion.p variants={reveal} className="hero-intro">
                Hey, I&apos;m Sagar — a product-minded developer who turns complex ideas into clear,
                considered interfaces.
              </motion.p>
              <motion.div variants={reveal} className="hero-actions">
                <a className="button button-primary" href="#work">
                  Explore my work <ArrowDownRight size={17} />
                </a>
                <a className="button button-text" href="#contact">
                  Get in touch <ArrowUpRight size={16} />
                </a>
              </motion.div>
              <motion.div variants={reveal} className="hero-footnote">
                <span>Based in Bhubaneswar, IN</span>
                <span className="footnote-divider" />
                <span>Working worldwide</span>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-art"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Abstract illustration representing creative development"
              role="img"
            >
              <span className="art-particle particle-one" />
              <span className="art-particle particle-two" />
              <span className="art-particle particle-three" />
              <span className="art-particle particle-four" />
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <motion.div
                className="art-sun"
                animate={{ y: [0, -9, 0], rotateY: [0, 8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="sun-core" />
                <span className="sun-ray ray-one" />
                <span className="sun-ray ray-two" />
                <span className="sun-ray ray-three" />
                <span className="sun-ray ray-four" />
              </motion.div>
              <motion.div
                className="floating-card code-card"
                animate={{ y: [0, -8, 0], rotate: [-3, -1, -3] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="card-window-dots"><i /><i /><i /></span>
                <div className="code-lines">
                  <span><b>const</b> idea =</span>
                  <span className="code-indent"><b>design</b>(<em>with care</em>)</span>
                  <span><b>return</b> impact<span className="code-cursor">_</span></span>
                </div>
              </motion.div>
              <motion.div
                className="floating-card spark-card"
                animate={{ y: [0, 7, 0], rotate: [3, 1, 3] }}
                transition={{ duration: 4.3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="spark-icon"><Sparkles size={17} /></span>
                <span>Made with intention</span>
              </motion.div>
              <div className="art-caption">
                <span>Curiosity meets craft</span>
                <span>Est. 2026</span>
              </div>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <span>Scroll to explore</span><ArrowDown size={15} />
          </a>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-grid mx-auto grid w-full max-w-6xl">
            <div className="about-stamp">
              <motion.div
                className="stamp-circle"
                initial={{ opacity: 0, scale: 0.82, rotate: -12 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.55 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <Code2 size={32} strokeWidth={1.4} />
                <span>CREATIVE BY NATURE · DEVELOPER BY CHOICE · </span>
              </motion.div>
              <motion.div
                className="stamp-note"
                initial={{ opacity: 0, y: 14, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: 5 }}
                viewport={{ once: true, amount: 0.55 }}
                transition={{ delay: 0.22, duration: 0.55 }}
              >
                A little bit<br />of everything.
              </motion.div>
            </div>
            <div className="about-copy">
              <SectionHeading eyebrow="A bit about me" title={<>Developer by trade.<br /><span>Curious by default.</span></>} />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: 0.08, duration: 0.55 }}
              >
                I&apos;m a fullstack developer who cares just as much about how a product feels as
                how it works. I partner with thoughtful teams to make the internet a little more
                useful, a little more human, and a lot more delightful.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: 0.16, duration: 0.55 }}
              >
                Over the last six years, I&apos;ve helped early-stage startups and established
                brands bring ambitious ideas to life — from the first sketch to the final, tiny
                interaction.
              </motion.p>
              <div className="about-stats">
                <StatCounter value={5} suffix="+" label="Years building" />
                <StatCounter value={24} label="Projects shipped" />
                <StatCounter value={12} label="Happy teams" />
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="mx-auto w-full max-w-6xl">
            <SectionHeading
              eyebrow="The toolkit"
              title={<>Good tools. <span>Better ideas.</span></>}
              copy="A flexible set of tools for turning thoughtful design into fast, accessible experiences."
            />
            <motion.div
              className="skills-grid"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{ visible: { transition: { staggerChildren: 0.055 } } }}
            >
              {skills.map((skill) => {
                const Icon = skill.icon
                return (
                  <motion.div
                    className="skill-card"
                    key={skill.name}
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                    }}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  >
                    <Icon className="skill-icon" style={{ color: skill.color }} />
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-group">{skill.group}</span>
                  </motion.div>
                )
              })}
            </motion.div>
            <div className="ai-tools-block">
              <div className="ai-tools-heading" data-aos="fade-up">
                <h3>AI &amp; agentic workflows</h3>
                <p>Tools and protocols that help me build, explore, and connect AI-powered workflows.</p>
              </div>
              <motion.div
                className="skills-grid"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={{ visible: { transition: { staggerChildren: 0.055 } } }}
              >
                {aiTools.map((tool) => {
                  const Icon = tool.icon
                  return (
                    <motion.div
                      className="skill-card"
                      key={tool.name}
                      variants={{
                        hidden: { opacity: 0, y: 16 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                      }}
                      whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    >
                      <Icon className="skill-icon" style={{ color: tool.color }} />
                      <span className="skill-name">{tool.name}</span>
                      <span className="skill-group">{tool.group}</span>
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          </div>
        </section>

        <section className="cert-section section-pad">
          <div className="mx-auto w-full max-w-6xl">
            <div className="cert-heading-row">
              <SectionHeading
                eyebrow="Keep on learning"
                title={<>A few things I&apos;ve <span>learned.</span></>}
                copy="Good work starts with a curious mind. These are a few milestones along the way."
              />
              <div className="cert-side-note" data-aos="fade-left">
                <span className="cert-seal"><Check size={17} /></span>
                <span>Always learning,<br />always making.</span>
              </div>
            </div>
            <div className="cert-grid">
              {certificates.map((certificate, index) => (
                <motion.article
                  className="cert-card"
                  key={certificate.title}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                  whileHover={{ y: -5, transition: { duration: 0.22 } }}
                >
                  <div className={`cert-mark ${certificate.tone}`}>{certificate.mark}</div>
                  <div className="cert-card-top">
                    <span>{certificate.issuer}</span><span>{certificate.year}</span>
                  </div>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.detail}</p>
                  <span className="cert-verified"><Check size={12} /> Sample credential</span>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="mx-auto w-full max-w-6xl">
            <div className="work-heading-row">
              <SectionHeading
                eyebrow="Selected work"
                title={<>A few things, <span>made with care.</span></>}
                copy="A selection of ideas turned into useful, meaningful digital products."
                light
              />
              <a className="work-email-link" href="mailto:your.email@example.com">
                Have a project in mind? <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {filters.map((item) => (
                <button
                  key={item}
                  className={filter === item ? 'filter-button active' : 'filter-button'}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                >
                  {item}
                </button>
              ))}
            </div>
            <motion.div className="projects-grid" layout>
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project) => (
                <motion.article
                  className="project-card"
                  key={project.name}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -8, transition: { duration: 0.24 } }}
                >
                  <a className={`project-visual ${project.tone}`} href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} project`}>
                    <span className="project-number">{project.number} / {project.type}</span>
                    <span className="project-symbol">{project.symbol}</span>
                    <span className="project-visual-link"><ExternalLink size={17} /></span>
                    <span className="project-visual-caption">{project.name}</span>
                  </a>
                  <div className="project-details">
                    <div className="project-title-row">
                      <h3>{project.name}</h3>
                      <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} project`}><ArrowUpRight size={18} /></a>
                    </div>
                    <p>{project.description}</p>
                    <div className="project-stack">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
            <div className="work-outro" data-aos="fade-up">
              <span>There&apos;s more where that came from.</span>
              <a href="https://github.com/sagarmintu" target="_blank" rel="noreferrer">
                Find me on GitHub <SiGithub size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-grid mx-auto grid w-full max-w-6xl">
            <motion.div
              className="contact-copy"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <SectionHeading
                eyebrow="Have a good one?"
                title={<>Let&apos;s make<br /><span>it happen.</span></>}
                copy="Have a project, a question, or just want to say hi? My inbox is always open."
              />
              <motion.a
                className="contact-email"
                href="mailto:sagarskbehera1996@gmail.com"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.18 }}
              >
                <span className="contact-icon"><Mail size={18} /></span>
                sagarskbehera1996@gmail.com <ArrowUpRight size={17} />
              </motion.a>
              <motion.div
                className="contact-socials"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              >
                <motion.a
                  href="https://github.com/sagarmintu"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                  whileHover={{ y: -3 }}
                >
                  <SiGithub size={18} />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/sagar-kumar-behera-b19a88146/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                  whileHover={{ y: -3 }}
                >
                  <FaLinkedinIn size={17} />
                </motion.a>
              </motion.div>
            </motion.div>
            <motion.form
              className="contact-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="form-heading">
                <h3>Send a little note</h3>
                <span>Usually replies within 2 days</span>
              </div>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" placeholder="Jane Smith" autoComplete="name" required />
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" placeholder="jane@company.com" autoComplete="email" required />
              <label htmlFor="contact-message">What&apos;s on your mind?</label>
              <textarea id="contact-message" name="message" rows="4" placeholder="Tell me a little about it..." required />
              <button className="button button-primary form-submit" type="submit">
                Send your message <Send size={15} />
              </button>
              <AnimatePresence>
                {formSent && (
                  <motion.p
                    className="form-feedback"
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.25 }}
                  >
                    Thanks for reaching out! This demo form isn&apos;t connected to an inbox yet — please use the email link instead.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner mx-auto flex w-full max-w-6xl items-center justify-between">
          <a className="wordmark footer-wordmark" href="#home">sagar<span>.</span></a>
          <span className="footer-credit">Designed & built with care <span className="footer-heart">♥</span></span>
          <div className="footer-right">
            <span>© {year} Sagar Kumar Behera</span>
            <a href="#home" aria-label="Back to top">Back to top <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  )
}

export default App
