import type { ReactNode } from 'react'
import {
  Award, BookOpen, BrainCircuit, CheckCircle2, ExternalLink, GraduationCap, Mail,
  MapPin, MessagesSquare, Music, ShieldCheck, Swords,
} from 'lucide-react'
import {
  about, achievements, certifications, education, marquee, profile, projects,
  publications, publicationVenue, skills, stats, type ProjectIcon,
} from '../data/portfolio'
import { Reveal, Tilt } from './effects'

// Brand marks are inlined because lucide-react no longer ships them.
export function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

const external = { target: '_blank', rel: 'noreferrer' } as const

function Section({ id, eyebrow, title, children }: {
  id: string
  eyebrow: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mb-12 sm:mb-16">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-violet-300">{eyebrow}</p>
        <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <span className="accent-line" aria-hidden="true" />
      </Reveal>
      {children}
    </section>
  )
}

export function Marquee() {
  return (
    <div className="marquee border-y border-white/5 bg-white/[0.015] py-5">
      <ul className="sr-only">
        {marquee.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {marquee.map((skill) => (
              <span key={skill} className="flex items-center gap-8 pr-8 text-sm font-medium whitespace-nowrap text-zinc-400">
                {skill}
                <span className="h-1 w-1 rounded-full bg-violet-400/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <Section id="about" eyebrow="Profile" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <Reveal>
          <p className="text-lg leading-8 text-zinc-300 sm:text-xl sm:leading-9">{about}</p>
        </Reveal>
        <ul className="grid grid-cols-3 gap-3 lg:grid-cols-1">
          {stats.map((stat, i) => (
            <Reveal as="li" key={stat.label} delay={i * 110}>
              <div className="panel flex h-full flex-col gap-1 p-4 lg:flex-row lg:items-center lg:gap-5 lg:p-5">
                <span className="text-gradient text-2xl font-bold sm:text-3xl lg:min-w-20">{stat.value}</span>
                <span className="text-xs text-zinc-400 sm:text-sm">{stat.label}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((category, i) => (
          <Reveal key={category.group} delay={(i % 3) * 110}>
            <div className="panel h-full p-6">
              <h3 className="mb-4 font-semibold text-white">{category.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item, j) => (
                  <Reveal as="li" key={item} delay={200 + (i % 3) * 110 + j * 70}>
                    <span className="chip">{item}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

const projectIcons: Record<ProjectIcon, typeof Mail> = {
  grievance: ShieldCheck,
  debate: Swords,
  chat: MessagesSquare,
  research: BrainCircuit,
  music: Music,
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, i) => {
          const Icon = projectIcons[project.icon]
          return (
            <Reveal
              key={project.title}
              delay={(i < 3 ? i : i - 3) * 130}
              className={`${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i === 4 ? 'md:col-span-2' : ''}`}
            >
              <Tilt>
                <article className="relative flex h-full flex-col p-7 [transform-style:preserve-3d]">
                  <div className="lift-lg mb-6 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-white shadow-lg shadow-violet-500/25">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  {project.tag && (
                    <p className="mb-3 w-fit rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-200">
                      {project.tag}
                    </p>
                  )}
                  <h3 className="lift-md text-xl font-semibold tracking-tight text-white">{project.title}</h3>
                  <p className="mt-3 mb-6 text-sm leading-7 text-zinc-400">{project.description}</p>
                  <ul className="lift-sm mt-auto flex flex-wrap gap-2" aria-label="Technologies">
                    {project.stack.map((tech) => <li key={tech} className="chip chip-sm">{tech}</li>)}
                  </ul>
                </article>
              </Tilt>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

function Publications() {
  return (
    <Section id="publications" eyebrow="Research" title="Publications">
      <ul className="grid gap-4">
        {publications.map((paper, i) => (
          <Reveal as="li" key={paper.doi} delay={i * 130}>
            <a href={`https://doi.org/${paper.doi}`} {...external} className="panel panel-link group flex items-start gap-5 p-6 sm:p-7">
              <BookOpen className="mt-1 shrink-0 text-violet-300" size={22} aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-widest text-blue-300">{publicationVenue} · Co-author</span>
                <span className="mt-2 block text-lg font-medium text-white">{paper.title}</span>
                <span className="mt-2 block text-sm break-all text-zinc-400">DOI: {paper.doi}</span>
              </span>
              <ExternalLink size={18} aria-hidden="true" className="shrink-0 text-zinc-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

function Certifications() {
  return (
    <Section id="certifications" eyebrow="Credentials" title="Certifications">
      <ul className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert, i) => (
          <Reveal as="li" key={cert.title} delay={(i % 2) * 130}>
            <div className="panel flex h-full items-start gap-4 p-6">
              <Award className="mt-0.5 shrink-0 text-violet-300" size={22} aria-hidden="true" />
              <div>
                <h3 className="font-medium text-white">{cert.title}</h3>
                <p className="mt-1 text-sm text-zinc-400">{cert.issuer}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

function Achievements() {
  return (
    <Section id="achievements" eyebrow="Highlights" title="Achievements">
      <ul className="grid gap-x-10 sm:grid-cols-2">
        {achievements.map((item, i) => (
          <Reveal as="li" key={item} delay={i * 90}>
            <div className="flex items-start gap-4 border-b border-white/10 py-5">
              <CheckCircle2 className="mt-0.5 shrink-0 text-blue-300" size={20} aria-hidden="true" />
              <span className="text-zinc-300">{item}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" eyebrow="Background" title="Education">
      <Reveal>
        <div className="panel p-7 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5 text-violet-300">
              <GraduationCap size={26} aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-white">{education.school}</h3>
              <p className="mt-2 text-zinc-300">{education.degree}</p>
              <p className="mt-2 text-sm text-zinc-400">{education.years} · {education.score}</p>
              <p className="mt-7 mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">Relevant coursework</p>
              <ul className="flex flex-wrap gap-2">
                {education.coursework.map((course, i) => (
                  <Reveal as="li" key={course} delay={150 + i * 80}>
                    <span className="chip">{course}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Get in touch" title="Contact">
      <Reveal>
        <div className="panel relative overflow-hidden px-6 py-14 text-center sm:py-20">
          <div className="orb -top-48 left-1/2 -ml-60 bg-violet-600/25" aria-hidden="true" />
          <div className="relative">
            <h3 className="text-2xl font-semibold text-white sm:text-3xl">Let&rsquo;s talk</h3>
            <p className="mt-4 break-all text-zinc-400">{profile.email}</p>
            <a href={`mailto:${profile.email}`} className="btn btn-primary mt-8">
              <Mail size={18} aria-hidden="true" /> Email me
            </a>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-400">
              <a href={profile.github} {...external} className="link"><GithubIcon size={16} /> GitHub</a>
              <a href={profile.linkedin} {...external} className="link"><LinkedinIcon size={16} /> LinkedIn</a>
              <span className="inline-flex items-center gap-2"><MapPin size={16} aria-hidden="true" /> {profile.location}</span>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

export default function Sections() {
  return (
    <>
      <About />
      <Skills />
      <Projects />
      <Publications />
      <Certifications />
      <Achievements />
      <Education />
      <Contact />
    </>
  )
}
