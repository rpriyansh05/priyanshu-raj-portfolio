import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { site, navigation } from './data/site'
import { projects } from './data/projects'
import { skills } from './data/skills'
import { experience } from './data/experience'

const ArrowLink = ({ children, href = '#', dark = false }) => <a className={`arrow-link ${dark ? 'arrow-link-dark' : ''}`} href={href}>{children}<ArrowUpRight size={16} strokeWidth={1.7} /></a>
const GithubIcon = () => <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.4-1.34-1.77-1.34-1.77-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" /></svg>
const LinkedinIcon = () => <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.57V8.99H3.56v11.46ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" /></svg>

const EmailIcon = () => <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" /></svg>

function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><a className="wordmark" href="#top" aria-label="Priyanshu Raj home"><span>{site.monogram}</span><small>Priyanshu Raj</small></a><nav className={open ? 'nav-links open' : 'nav-links'}>{navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav><button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button></header>
}

function SectionLabel({ number, children }) { return <div className="section-label"><span>{number}</span><span>{children}</span></div> }

function Hero() {
  return <section className="hero section-shell" id="top"><div className="hero-copy"><p className="eyebrow">Software · AI · Product innovation</p><h1>Building technology<br />that makes life simpler<br />and businesses <em>smarter.</em></h1><p className="hero-intro">I'm Priyanshu Raj. I explore the intersection of software, artificial intelligence and entrepreneurship to turn real-world challenges into meaningful digital solutions.</p><div className="hero-actions"><a className="button button-dark" href="#projects">Explore my work <ArrowDownRight size={17} /></a><a className="text-link" href="#contact">Let's connect <ArrowUpRight size={15} /></a></div><div className="hero-social"><a href={site.social.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a></div></div><div className="hero-aside"><div className="portrait-placeholder"><img className="profile-photo" src="/images/priyanshu-raj.jpg" alt="Priyanshu Raj – Personal profile photograph" /></div><p className="aside-note">Exploring how technology and AI can solve practical problems and make everyday work better.</p></div></section>
}

function About() { return <section className="section-shell about" id="about"><SectionLabel number="01">A little about me</SectionLabel><div className="about-grid"><h2>Curious by nature.<br /><span>Practical by craft.</span></h2><div className="about-copy"><p>I'm interested in how software and artificial intelligence can be applied to real-world problems—not as buzzwords, but as tools that can simplify work and improve everyday experiences.</p><p>I like understanding the problem behind the request, shaping a practical product direction and then building the systems that make it useful.</p><p className="muted">My long-term ambition is to create meaningful digital products and, eventually, build a technology company of my own. For now, I'm building the foundation one honest project at a time.</p></div></div></section> }

function Expertise() { return <section className="dark-section" id="expertise"><div className="section-shell"><SectionLabel number="02">What I work with</SectionLabel><div className="expertise-head"><h2>Tools for turning<br /><em>ideas into systems.</em></h2><p>These are tools and working areas I'm learning and using to turn problems into practical digital solutions. They are part of my toolkit—not a claim of mastery in everything.</p></div><div className="skills-grid">{skills.map(skill => <article className="skill" key={skill.name}><span className="skill-number">{skill.label}</span><h3>{skill.name}</h3><ul>{skill.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></div></section> }

function Approach() { const steps = ['Understand the real-world problem.', 'Identify opportunities for software and AI.', 'Design a practical solution.', 'Build, test and continuously improve.', 'Focus on usability and measurable value.']; return <section className="section-shell approach" id="approach"><SectionLabel number="03">How I approach problems</SectionLabel><div className="approach-head"><h2>Start with the<br /><em>problem, not the code.</em></h2><p>I care about the outcome a product creates for people and businesses. Technology is how I get there.</p></div><div className="approach-steps">{steps.map((step, index) => <div className="approach-step" key={step}><span>0{index + 1}</span><p>{step}</p></div>)}</div></section> }

function ProjectCard({ project }) { return <article className={`project-card accent-${project.accent}`}><div className={`project-visual${project.image ? ' has-preview' : ''}`}>{project.image && <img className="project-preview" src={project.image} alt={project.imageAlt} />}<span>{project.number}</span><div className="visual-lines"><i></i><i></i><i></i></div><div className="visual-caption">{project.image ? 'Live application' : 'Project study'}</div></div><div className="project-content"><div className="project-meta"><span>{project.type}</span><span>{project.number}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-details"><div><strong>Problem</strong><span>{project.problem}</span></div><div><strong>Approach</strong><span>{project.solution}</span></div></div><div className="stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>{project.liveDemo ? <a className="project-demo" href={project.liveDemo} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={14} /></a> : <span className="project-status">Independent project · Details to be added</span>}</div></article> }

function Projects() { return <section className="section-shell projects" id="projects"><SectionLabel number="04">Selected work</SectionLabel><div className="projects-head"><h2>Things I'm<br /><em>building.</em></h2><p>A selection of independent project directions. Each one is a chance to learn, test an idea and make something useful.</p></div><div className="project-list">{projects.map(project => <ProjectCard key={project.name} project={project} />)}</div></section> }

function Experience() { return <section className="section-shell experience" id="experience"><SectionLabel number="05">Experience & education</SectionLabel><div className="experience-grid"><h2>The work<br /><em>behind the work.</em></h2><div className="timeline">{experience.map(item => <div className="timeline-item" key={item.title}><span className="timeline-year">{item.year}</span><div><span className="timeline-kind">{item.kind}</span><h3>{item.title}</h3><p>{item.detail}</p></div></div>)}</div></div></section> }

function Journal() { return <section className="journal" id="journal"><div className="section-shell journal-inner"><SectionLabel number="06">Journal</SectionLabel><div className="journal-grid"><h2>Notes from<br /><em>the build.</em></h2><div><p>A future archive for notes on applying AI to business problems, building useful products, Java and Spring Boot, backend architecture, APIs, databases and independent software projects.</p><span className="coming-soon">Writing archive coming soon</span></div></div></div></section> }

function Contact() {
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity()) return

    setStatus('sending')
    setErrorMessage('')
    const formData = new FormData(form)
    const templateParams = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      message: String(formData.get('message') || '').trim(),
    }

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('Email service configuration is missing.')
      }

      await emailjs.send(serviceId, templateId, templateParams, publicKey)
      form.reset()
      setStatus('success')
    } catch (error) {
      console.error('EmailJS submission failed:', error)
      const details = [
        error?.status ? `Status ${error.status}` : '',
        error?.text || error?.message || 'Unknown EmailJS error',
      ].filter(Boolean).join(': ')
      setErrorMessage(`EmailJS could not send this message — ${details}`)
      setStatus('error')
    }
  }

  const isSending = status === 'sending'
  const feedback = status === 'success'
    ? 'Thanks — your message has been sent.'
    : status === 'error'
      ? errorMessage || 'EmailJS could not send this message. Please try again.'
      : 'Your message will be sent securely through EmailJS.'

  return <section className="contact" id="contact"><div className="section-shell"><SectionLabel number="07">Start a conversation</SectionLabel><div className="contact-grid"><div><h2>Have an idea?<br /><em>Let's talk.</em></h2><p>I'm open to thoughtful conversations about software, product ideas, collaboration and opportunities to learn.</p><div className="contact-links"><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><ArrowUpRight size={20} /></a><a href={site.social.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><ArrowUpRight size={20} /></a><a className="email-contact-link" href={`mailto:${site.contactEmail}`} aria-label="Email Priyanshu Raj"><span>{site.contactEmail}</span><ArrowUpRight size={20} /></a></div></div><form className="contact-form" onSubmit={handleSubmit} noValidate><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@example.com" /></label><label>Message<textarea name="message" required rows="4" placeholder="What are you working on?" /></label><button className="form-submit" type="submit" disabled={isSending}>{isSending ? <><span className="form-spinner" aria-hidden="true" />Sending…</> : 'Prepare message'} {!isSending && <ArrowUpRight size={16} />}</button><p className={`form-note form-feedback form-feedback-${status}`} role="status" aria-live="polite">{feedback}</p></form></div></div></section>
}

function Footer() { return <footer className="footer"><div className="section-shell footer-top"><a className="wordmark" href="#top"><span>{site.monogram}</span><small>Priyanshu Raj</small></a><p>Building useful software.<br />Exploring better ideas.</p><div className="footer-social"><a href={site.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile of Priyanshu Raj"><LinkedinIcon /></a><a href={`mailto:${site.contactEmail}`} aria-label="Email Priyanshu Raj"><EmailIcon /></a></div></div><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} Priyanshu Raj</span><span>Designed & built with care</span></div></footer> }

export default function App() { const structuredData = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Person', name: site.name, url: site.url, sameAs: [site.social.github, site.social.linkedin], description: site.description }, { '@type': 'ProfilePage', name: `${site.name} — Personal Technology Brand`, url: site.url, mainEntity: { '@type': 'Person', name: site.name } }] }; return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><Navbar /><main><Hero /><About /><Expertise /><Projects /><Approach /><Experience /><Journal /><Contact /></main><Footer /></> }

