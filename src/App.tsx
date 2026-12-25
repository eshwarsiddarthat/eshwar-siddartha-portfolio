
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight, ArrowUpRight, Download, Sun, Moon, Menu, X,
  Github, Linkedin, Mail, Code2, Database, Layers3,
  GraduationCap, Trophy, MapPin, ExternalLink, Send,
  CheckCircle2, Terminal, Zap, Award
} from 'lucide-react'

import profileImg from './assets/profile.jpg'
import sentinelImg from './assets/sentinel.png'
import resolveiqImg from './assets/resolveiq.png'

const emailAddress = 'teshwarsiddarth@gmail.com'

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Journey', 'experience'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Profiles', 'profiles'],
  ['Contact', 'contact']
]

const projects = [
  {
    number: '01',
    title: 'Appscrip Sentinel',
    subtitle: 'Real-Time Device Monitoring & Incident Management',
    category: 'BACKEND & REAL-TIME SYSTEMS',
    description: 'A device monitoring and incident management platform designed to track device activity, process incoming events, and automatically identify conditions that require attention.',
    image: sentinelImg,
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'WebSockets', 'JavaScript'],
    features: [
      'Real-time device monitoring and event tracking',
      'Configurable rules for automated incident generation',
      'Duplicate event protection and offline event replay',
      'Incident acknowledgement and resolution workflow'
    ],
    github: 'https://github.com/eshwarsiddarthat/appscrip-sentinel',
    demo: 'https://appscrip-sentinel.onrender.com'
  },
  {
    number: '02',
    title: 'ResolveIQ',
    subtitle: 'AI-Powered Support Ticket Management System',
    category: 'FULL STACK & MACHINE LEARNING',
    description: 'An intelligent support ticket management application that uses machine learning to predict ticket categories and priorities, helping teams organize and manage support requests.',
    image: resolveiqImg,
    technologies: ['Python', 'Django REST Framework', 'React', 'PostgreSQL', 'Scikit-learn'],
    features: [
      'AI-based ticket category and priority prediction',
      'Role-based access for administrators and agents',
      'Ticket assignment and status tracking',
      'Analytics dashboard and CSV export'
    ],
    github: '',
    demo: 'https://resolveiq-frontend.vercel.app/'
  }
]

const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'JavaScript', 'SQL', 'OOP', 'Data Structures'] },
  { title: 'Frontend', icon: Layers3, items: ['React.js', 'HTML5', 'CSS3', 'Responsive Design'] },
  { title: 'Backend', icon: Terminal, items: ['Django', 'FastAPI', 'Django REST Framework', 'REST APIs'] },
  { title: 'Databases', icon: Database, items: ['PostgreSQL', 'MySQL', 'SQLite', 'SQLAlchemy'] },
  { title: 'Tools & Testing', icon: CheckCircle2, items: ['Git', 'GitHub', 'VS Code', 'Pytest', 'Debugging'] }
]



function openGmail(subject = '', body = '') {
  const url = new URL('https://mail.google.com/mail/')
  url.searchParams.set('view', 'cm')
  url.searchParams.set('fs', '1')
  url.searchParams.set('to', emailAddress)
  if (subject) url.searchParams.set('su', subject)
  if (body) url.searchParams.set('body', body)
  window.open(url.toString(), '_blank', 'noopener,noreferrer')
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

      if (visible[0]) setActiveSection(visible[0].target.id)
    }, { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.15, 0.3, 0.5] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const handleContactSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const sender = String(data.get('email') || '').trim()
    const subject = String(data.get('subject') || '').trim()
    const message = String(data.get('message') || '').trim()
    const body = `Hello Eshwar,\n\n${message}\n\nRegards,\n${name}\n${sender}`

    openGmail(subject || `Portfolio enquiry from ${name}`, body)
  }

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="nav-container">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">ES</span>
            <span className="brand-name">Eshwar Siddartha</span>
          </a>

          <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'nav-link active' : 'nav-link'} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a className="resume-button" href="/Eshwar-Siddartha-Resume.pdf" target="_blank" rel="noreferrer">
              <Download size={15} /> Resume
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-container">
            <motion.div className="hero-content" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              <div className="availability"><span className="availability-dot" /> Open to opportunities</div>
              <p className="hero-greeting">Hello, I'm</p>
              <h1>Eshwar <span className="gradient-text">Siddartha T.</span></h1>
              <p className="hero-role">Python & Full Stack Developer</p>
              <h2 className="hero-tagline">I build software that <span className="gradient-text">solves real problems.</span></h2>
              <p className="hero-description">
                Software Developer with a foundation in Artificial Intelligence and Machine Learning.
                I focus on building practical web applications, developing REST APIs, and creating
                reliable backend systems using Python, Django, and FastAPI.
              </p>
              <div className="hero-buttons">
                <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
                <a className="button button-secondary" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`} target="_blank" rel="noreferrer">
                  <Mail size={17} /> Get in touch
                </a>
              </div>
              <div className="hero-socials">
                <a href="https://github.com/eshwarsiddarthat" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
                <a href="https://www.linkedin.com/in/eshwar-siddartha-t-49a20129a" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
                <a href="https://leetcode.com/progress/" target="_blank" rel="noreferrer" aria-label="LeetCode"><Code2 size={19} /></a>
                <button onClick={() => openGmail('Hello Eshwar')} aria-label="Email"><Mail size={18} /></button>
                <span className="social-location"><MapPin size={15} /> Bengaluru, India</span>
              </div>
            </motion.div>

            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75 }}>
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="profile-frame"><img src={profileImg} alt="Eshwar Siddartha" /></div>
              <div className="hero-image-caption"><span className="caption-indicator" /> Software Developer</div>
              <div className="hero-visual-note"><Code2 size={17} /> Building with purpose</div>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about">Discover more <ArrowRight size={15} /></a>
        </section>

        <section className="section" id="about">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">A LITTLE ABOUT ME</span>
              <h2>More than just <span className="gradient-text">code.</span></h2>
              <p>My background, what I enjoy building, and where I am growing.</p>
            </div>
            <div className="about-grid">
              <div className="about-copy panel">
                <span className="panel-kicker">WHO I AM</span>
                <h3>Curious by nature. Developer by passion.</h3>
                <p>
                  I am a Software Developer based in Bengaluru with a background in Artificial
                  Intelligence and Machine Learning. I enjoy turning ideas into useful applications
                  and solving problems through clean, maintainable code.
                </p>
                <p>
                  Through software development training and hands-on projects, I have worked with
                  Python, Django, FastAPI, React, databases, and REST API development. I am
                  particularly interested in backend engineering and dependable full-stack applications.
                </p>
                <a className="text-link" href="#projects">See what I have built <ArrowUpRight size={17} /></a>
              </div>
              <div className="about-facts">
                <div className="fact-card panel">
                  <GraduationCap />
                  <div><span className="fact-label">EDUCATION</span><h4>B.E. Artificial Intelligence & Machine Learning</h4><p>Jyothy Institute of Technology, Bengaluru</p><span className="fact-meta">2022 – 2026 · CGPA 8.2/10</span></div>
                </div>
                <div className="fact-card panel">
                  <Layers3 />
                  <div><span className="fact-label">TRAINING</span><h4>Software Development Training</h4><p>Dhee Coding Lab, Bengaluru</p><span className="fact-meta">February 2026 – Present</span></div>
                </div>
                <div className="fact-card panel">
                  <MapPin />
                  <div><span className="fact-label">LOCATION</span><h4>Bengaluru, Karnataka</h4><p>India</p><span className="fact-meta">Interested in software development</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section alternate-section" id="experience">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">MY JOURNEY</span>
              <h2>Education & <span className="gradient-text">training.</span></h2>
              <p>The experiences that shaped my technical foundation.</p>
            </div>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-marker"><GraduationCap /></div>
                <div className="timeline-card panel">
                  <div className="timeline-topline"><span className="timeline-type">EDUCATION</span><span className="timeline-date">2022 – 2026</span></div>
                  <h3>B.E. – Artificial Intelligence and Machine Learning</h3>
                  <h4>Jyothy Institute of Technology, Bengaluru · VTU</h4>
                  <p>Developed a foundation in programming, databases, software development, and artificial intelligence.</p>
                  <span className="timeline-result">CGPA: 8.2 / 10</span>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker"><Code2 /></div>
                <div className="timeline-card panel">
                  <div className="timeline-topline"><span className="timeline-type">PROFESSIONAL TRAINING</span><span className="timeline-date">Feb 2026 – Present</span></div>
                  <h3>Software Development Training</h3>
                  <h4>Dhee Coding Lab, Bengaluru</h4>
                  <p>Practical training in Python, Django, JavaScript, React, MySQL, REST APIs, CRUD operations, and Git/GitHub, with emphasis on building and debugging applications.</p>
                  <div className="inline-tags"><span>Python</span><span>Django</span><span>React</span><span>MySQL</span><span>REST APIs</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">MY TOOLKIT</span>
              <h2>Technical <span className="gradient-text">skills.</span></h2>
              <p>Technologies and tools I use to develop applications.</p>
            </div>
            <div className="skills-grid">
              {skills.map((group, index) => {
                const Icon = group.icon
                return (
                  <motion.div className="skill-card panel" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                    <div className="skill-icon"><Icon size={21} /></div>
                    <h3>{group.title}</h3>
                    <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section alternate-section" id="projects">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">SELECTED WORK</span>
              <h2>Things I've <span className="gradient-text">built.</span></h2>
              <p>Projects that bring together problem-solving and practical development.</p>
            </div>
            <div className="projects-list">
              {projects.map((project, index) => (
                <motion.article className={`project-card panel ${index % 2 ? 'project-reverse' : ''}`} key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5 }}>
                  <div className="project-visual"><div className="project-image"><img src={project.image} alt={`${project.title} project screenshot`} /></div></div>
                  <div className="project-content">
                    <span className="project-number">{project.number} / {project.category}</span>
                    <h3>{project.title}</h3>
                    <h4>{project.subtitle}</h4>
                    <p>{project.description}</p>
                    <ul className="project-features">
                      {project.features.map((feature) => <li key={feature}><CheckCircle2 size={16} /><span>{feature}</span></li>)}
                    </ul>
                    <div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                    <div className="project-links">
                      {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={17} /> Source code <ExternalLink size={14} /></a>}
                      <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo <ArrowUpRight size={14} /></a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="profiles">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">ONLINE PRESENCE</span>
              <h2>Coding profiles & <span className="gradient-text">connections.</span></h2>
              <p>Explore my professional profile and problem-solving progress.</p>
            </div>

            <div className="coding-profile-card panel">
              <div className="coding-profile-heading">
                <div className="profile-platform-icon"><Code2 size={25} /></div>
                <div>
                  <span className="panel-kicker">PROBLEM SOLVING</span>
                  <h3>LeetCode Progress</h3>
                  <p>My current problem-solving activity</p>
                </div>
                <a className="profile-visit" href="https://leetcode.com/progress/" target="_blank" rel="noreferrer">
                  View profile <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="coding-highlight">
                <div><strong>106</strong><span>Problems solved</span></div>
                <div><strong>81.4%</strong><span>Beats users</span></div>
                <div><strong>91.7%</strong><span>Acceptance rate</span></div>
              </div>

              <div className="difficulty-breakdown">
                <div className="difficulty-row"><span>Easy</span><strong>20</strong><div className="difficulty-track"><span style={{ width: '18.9%' }} /></div></div>
                <div className="difficulty-row"><span>Medium</span><strong>67</strong><div className="difficulty-track medium"><span style={{ width: '63.2%' }} /></div></div>
                <div className="difficulty-row"><span>Hard</span><strong>19</strong><div className="difficulty-track hard"><span style={{ width: '17.9%' }} /></div></div>
              </div>

              <div className="submission-total"><Terminal size={17} /> 133 total submissions</div>
            </div>

            <div className="social-profile-grid">
              <a className="social-profile-card panel" href="https://www.linkedin.com/in/eshwar-siddartha-t-49a20129a" target="_blank" rel="noreferrer">
                <div className="social-profile-icon linkedin-icon"><Linkedin size={23} /></div>
                <div><span className="panel-kicker">PROFESSIONAL NETWORK</span><h3>LinkedIn</h3><p>Connect with me professionally.</p></div>
                <ArrowUpRight />
              </a>
              <a className="social-profile-card panel" href="https://github.com/eshwarsiddarthat" target="_blank" rel="noreferrer">
                <div className="social-profile-icon"><Github size={23} /></div>
                <div><span className="panel-kicker">CODE & PROJECTS</span><h3>GitHub</h3><p>Explore my repositories and projects.</p></div>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <section className="section alternate-section">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">MILESTONES</span>
              <h2>Beyond the <span className="gradient-text">projects.</span></h2>
              <p>Some experiences that encouraged me to keep learning.</p>
            </div>
            <div className="achievement-grid">
              <div className="achievement-card panel"><div className="achievement-icon"><Trophy /></div><div><h3>Second Prize – Project Exhibition</h3><p>KrishiNetra · CSI & IEEE Student Chapter</p></div></div>
              <div className="achievement-card panel"><div className="achievement-icon"><Zap /></div><div><h3>NeuralHack Hackathon</h3><p>Hackathon participant</p></div></div>
              <div className="achievement-card panel"><div className="achievement-icon"><Award /></div><div><h3>Google Cloud Computing Foundations</h3><p>Cloud Computing Fundamentals certificate</p></div></div>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-container">
            <div className="section-heading">
              <span className="eyebrow">LET'S CONNECT</span>
              <h2>Let's start a <span className="gradient-text">conversation.</span></h2>
              <p>Have an opportunity, an idea, or just want to connect? I'd love to hear from you.</p>
            </div>
            <div className="contact-grid">
              <div className="contact-copy panel">
                <span className="panel-kicker">GET IN TOUCH</span>
                <h3>Let's build something meaningful.</h3>
                <p>I am interested in connecting with people, learning about opportunities, and working on useful software products.</p>
                <button className="contact-email" onClick={() => openGmail('Hello Eshwar')}>
                  <span className="contact-icon"><Mail size={19} /></span>
                  <span><small>EMAIL</small><strong>{emailAddress}</strong></span><ArrowUpRight size={17} />
                </button>
                <a className="contact-email" href="https://www.linkedin.com/in/eshwar-siddartha-t-49a20129a" target="_blank" rel="noreferrer">
                  <span className="contact-icon"><Linkedin size={19} /></span>
                  <span><small>LINKEDIN</small><strong>Connect with me</strong></span><ArrowUpRight size={17} />
                </a>
                <a className="contact-email" href="https://github.com/eshwarsiddarthat" target="_blank" rel="noreferrer">
                  <span className="contact-icon"><Github size={19} /></span>
                  <span><small>GITHUB</small><strong>eshwarsiddarthat</strong></span><ArrowUpRight size={17} />
                </a>
                <div className="contact-location"><MapPin size={17} /> Bengaluru, Karnataka, India</div>
              </div>

              <form className="contact-form panel" onSubmit={handleContactSubmit}>
                <div className="form-heading"><h3>Send me a message</h3><p>Complete the form and Gmail will open with your message prepared.</p></div>
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" name="name" type="text" placeholder="Enter your name" autoComplete="name" required />
                <label htmlFor="contact-email">Your email</label>
                <input id="contact-email" name="email" type="email" placeholder="Enter your email address" autoComplete="email" required />
                <label htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text" placeholder="What is this about?" required />
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows={5} placeholder="Write your message..." required />
                <button className="button button-primary submit-button" type="submit">Open Gmail <Send size={16} /></button>
                <p className="form-note">Your message is not sent automatically. Review it in Gmail and press Send.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-container">
          <a className="brand" href="#home"><span className="brand-mark">ES</span><span className="brand-name">Eshwar Siddartha</span></a>
          <p>Thoughtfully designed. Carefully developed.</p>
          <a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUpRight size={18} /></a>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} Eshwar Siddartha T. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default App
