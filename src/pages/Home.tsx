import type { CSSProperties, PointerEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, Download, Mail } from 'lucide-react'
import {
  about, achievements, certifications, education, facts, profile, skills,
} from '../data/portfolio'
import { projects, type Project } from '../data/projects'
import { publications } from '../data/publications'
import { useParallax, useProgress } from '../lib/motion'
import { Scene } from '../scenes'
import { Layer } from '../components/Backdrop'
import { external, GithubIcon, Heading, Reveal, SectionLink, SocialLinks, Tags, usePageMeta } from '../components/ui'

const enter = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

function Hero() {
  const first = useParallax<HTMLSpanElement>({ speed: -0.16, axis: 'x', from: 'top' })
  const last = useParallax<HTMLSpanElement>({ speed: 0.16, axis: 'x', from: 'top' })

  // The light on the letters follows the mouse along the blade.
  const follow = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    event.currentTarget.style.setProperty('--mx', `${(event.clientX / window.innerWidth) * 100}%`)
  }

  return (
    <section id="top" className="hero" onPointerMove={follow}>
      <Layer speed={0.32} className="bg-glow" />
      <Layer speed={0.24} className="bg-grid" />
      <Layer speed={0.45} className="bg-dust" />
      <Layer speed={0.14} className="bg-dust bg-dust-near" />

      <div className="wrap hero-inner">
        <h1 className="hero-name" aria-label={profile.name}>
          <span className="hero-row" aria-hidden="true">
            <span ref={first} className="hero-shift"><span className="hero-word hero-first">{profile.firstName}</span></span>
          </span>
          <span className="hero-blade" aria-hidden="true" />
          <span className="hero-row hero-row-last" aria-hidden="true">
            <span ref={last} className="hero-shift"><span className="hero-word hero-last">{profile.lastName}</span></span>
          </span>
        </h1>

        <div className="hero-foot">
          <div className="enter max-w-xl" style={enter(900)}>
            <p className="hero-roles">{profile.roles}</p>
            <p className="mt-3 text-dim">{profile.intro}</p>
          </div>
          <div className="enter flex flex-wrap items-center gap-x-4 gap-y-5" style={enter(1050)}>
            <SectionLink id="projects" className="btn btn-solid">
              View projects <ArrowRight size={18} aria-hidden="true" />
            </SectionLink>
            <a href={profile.resume} download className="btn btn-line">
              <Download size={18} aria-hidden="true" /> Download resume
            </a>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, className }: { project: Project; className: string }) {
  const art = useParallax<HTMLDivElement>({ speed: 0.05 })
  return (
    <Reveal as="li" className={className}>
      <article className="card">
        <div className="card-art"><div ref={art}><Scene id={project.scene} bare /></div></div>
        <div className="card-body">
          <div className="min-w-0">
            {project.status && <p className="status status-draft">{project.status}</p>}
            <h3 className="card-title">
              <Link to={`/projects/${project.slug}`} viewTransition className="card-link">{project.title}</Link>
            </h3>
            <p className="mt-3 max-w-xl text-dim">{project.tagline}</p>
          </div>
          <div className="card-side">
            <Tags items={project.stack} />
            <div className="card-actions">
              <span className="card-more" aria-hidden="true">Read the story <ArrowRight size={17} /></span>
              {project.live && (
                <a href={project.live} {...external} className="text-link" aria-label={`${project.title} live site`}>
                  <ArrowUpRight size={17} aria-hidden="true" /> Live
                </a>
              )}
              {project.github && (
                <a href={project.github} {...external} className="text-link" aria-label={`${project.title} on GitHub`}>
                  <GithubIcon size={16} /> GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

const spans = ['card-wide', 'lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

function Projects() {
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="section wrap">
      <Heading id="projects-title">Projects</Heading>
      <ul className="grid gap-6 lg:grid-cols-12">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} className={spans[i] ?? 'lg:col-span-6'} />
        ))}
      </ul>
    </section>
  )
}

function Publications() {
  return (
    <section id="publications" tabIndex={-1} aria-labelledby="publications-title" className="section wrap">
      <Heading id="publications-title">Research</Heading>
      <ul className="border-t border-line">
        {publications.map((paper) => (
          <Reveal as="li" key={paper.slug}>
            <Link to={`/publications/${paper.slug}`} viewTransition className="paper">
              <span>
                <span className={`status ${paper.published ? '' : 'status-draft'}`}>{paper.status}</span>
                <span className="mt-3 block text-dim">{paper.published ? paper.venueShort : paper.year}</span>
              </span>
              <span>
                <span className="paper-title">{paper.title}</span>
                <span className="mt-3 block max-w-2xl text-dim">{paper.summary}</span>
              </span>
              <ArrowRight className="paper-arrow" size={28} aria-hidden="true" />
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

function About() {
  const text = useProgress<HTMLParagraphElement>()
  const words = about.split(' ')
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="section wrap">
      <Heading id="about-title">About</Heading>
      <p ref={text} className="statement" style={{ '--n': words.length } as CSSProperties}>
        {words.map((word, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties}>{word} </span>
        ))}
      </p>
      <dl className="facts">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="section wrap">
      <Heading id="skills-title">Skills</Heading>
      <dl className="skills">
        {skills.map(({ group, items }) => (
          <Reveal key={group} className="skill-row">
            <dt>{group}</dt>
            <dd>{items.map((item) => <span key={item}>{item}</span>)}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}

function Record() {
  return (
    <section id="achievements" tabIndex={-1} aria-labelledby="achievements-title" className="section wrap">
      <Heading id="achievements-title">Achievements</Heading>
      <ul className="achievements">
        {achievements.map((item, i) => (
          <Reveal as="li" key={item} delay={i * 60}>{item}</Reveal>
        ))}
      </ul>

      <div className="mt-20 grid gap-16 lg:mt-28 lg:grid-cols-2">
        <Reveal>
          <h3 className="subheading" id="education">Education</h3>
          <p className="mt-6 text-xl font-semibold text-ink">{education.school}</p>
          <p className="mt-2">{education.degree}</p>
          <p className="mt-2 text-dim">{education.years}, {education.score}</p>
          <p className="mt-6 text-dim">Relevant coursework</p>
          <Tags items={education.coursework} label="Relevant coursework" />
        </Reveal>
        <Reveal>
          <h3 className="subheading" id="certifications">Certifications</h3>
          <ul className="mt-3">
            {certifications.map((cert) => (
              <li key={cert.title} className="border-b border-line py-4">
                <p className="font-semibold text-ink">{cert.title}</p>
                <p className="mt-1 text-dim">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap relative">
        <Heading id="contact-title">Let’s talk</Heading>
        <Reveal>
          <a href={`mailto:${profile.email}`} className="contact-mail">{profile.email}</a>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a href={`mailto:${profile.email}`} className="btn btn-solid">
              <Mail size={18} aria-hidden="true" /> Email me
            </a>
            <SocialLinks named className="gap-x-6" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  usePageMeta(
    `${profile.name} | Full-Stack Developer & AI Researcher`,
    'Portfolio of Himanshu Sharma, Computer Science student at Chandigarh University: full-stack web apps, applied AI research and two co-authored IEEE conference papers.',
  )
  return (
    <>
      <Hero />
      <Projects />
      <Publications />
      <About />
      <Skills />
      <Record />
      <Contact />
    </>
  )
}
