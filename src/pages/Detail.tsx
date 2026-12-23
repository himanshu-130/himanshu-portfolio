import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'
import { findProject, projects } from '../data/projects'
import { findPublication, publications } from '../data/publications'
import { useProgress } from '../lib/motion'
import { Scene, type SceneId } from '../scenes'
import { Backdrop, type BackdropId } from '../components/Backdrop'
import { external, GithubIcon, Heading, Reveal, SectionLink, Tags, usePageMeta } from '../components/ui'
import NotFound from './NotFound'

function DetailPage({ back, title, lead, word, backdrop, scene, status, children, hero, next }: {
  back: { id: string; label: string }
  title: string
  lead: string
  word: string
  backdrop: BackdropId
  scene: SceneId
  status?: ReactNode
  /** Tags, facts and buttons under the lead */
  hero: ReactNode
  children: ReactNode
  next: { to: string; label: string; title: string }
}) {
  const size = title.length < 18 ? 'title-xl' : title.length < 40 ? 'title-lg' : 'title-md'
  return (
    <article>
      <header className="detail-hero">
        <Backdrop id={backdrop} word={word} />
        <div className="wrap relative">
          <SectionLink id={back.id} className="back"><ArrowLeft size={18} aria-hidden="true" /> {back.label}</SectionLink>
          {status}
          <h1 className={`detail-title ${size}`}>{title}</h1>
          <p className="detail-lead">{lead}</p>
          {hero}
        </div>
      </header>

      <div className="wrap detail-scene">
        <Reveal><Scene id={scene} /></Reveal>
      </div>

      {children}

      <Link to={next.to} viewTransition className="next">
        <span className="wrap">
          <span className="text-dim">{next.label}</span>
          <span className="next-title">{next.title} <ArrowRight aria-hidden="true" /></span>
        </span>
      </Link>
    </article>
  )
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="block-row wrap">
      <div className="block-head"><Heading id={id}>{title}</Heading></div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <Reveal className="prose">
      {paragraphs.map((text) => <p key={text}>{text}</p>)}
    </Reveal>
  )
}

function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useProgress<HTMLOListElement>()
  return (
    <ol ref={ref} className="steps">
      {steps.map((step) => (
        <Reveal as="li" key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}

export function ProjectPage() {
  const project = findProject(useParams().slug)
  usePageMeta(
    project ? `${project.title} | ${profile.name}` : `Page not found | ${profile.name}`,
    project?.tagline ?? 'This page does not exist.',
  )
  if (!project) return <NotFound />
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <DetailPage
      key={project.slug}
      back={{ id: 'projects', label: 'All projects' }}
      title={project.title}
      lead={project.tagline}
      word={project.short}
      backdrop={project.backdrop}
      scene={project.scene}
      status={project.status && <p className="status status-draft">{project.status}</p>}
      hero={
        <>
          <Tags items={project.stack} />
          <div className="mt-9 flex flex-wrap items-center gap-4 empty:hidden">
            {project.live && (
              <a href={project.live} {...external} className="btn btn-solid">
                Open the live app <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a href={project.github} {...external} className={`btn ${project.live ? 'btn-line' : 'btn-solid'}`}>
                <GithubIcon size={18} /> View on GitHub
              </a>
            )}
            {project.related && (
              <Link to={project.related.to} viewTransition className="btn btn-line">
                {project.related.label} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
          {project.note && <p className="mt-5 text-dim">{project.note}</p>}
        </>
      }
      next={{ to: `/projects/${next.slug}`, label: 'Next project', title: next.title }}
    >
      <Block id="what" title="What it does"><Prose paragraphs={project.what} /></Block>
      <Block id="how" title="How it works"><Steps steps={project.how} /></Block>
      <Block id="features" title="Key features">
        <ul className="features">
          {project.features.map((feature) => (
            <Reveal as="li" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </Reveal>
          ))}
        </ul>
      </Block>
      <Block id="lessons" title="Challenges & what I learned">
        <ul className="lessons">
          {project.lessons.map((lesson) => (
            <Reveal as="li" key={lesson.challenge}>
              <p className="lesson-problem">{lesson.challenge}</p>
              <p className="lesson-learned">{lesson.learned}</p>
            </Reveal>
          ))}
        </ul>
      </Block>
    </DetailPage>
  )
}

export function PublicationPage() {
  const paper = findPublication(useParams().slug)
  usePageMeta(
    paper ? `${paper.title} | ${profile.name}` : `Page not found | ${profile.name}`,
    paper?.summary ?? 'This page does not exist.',
  )
  if (!paper) return <NotFound />
  const next = publications[(publications.indexOf(paper) + 1) % publications.length]

  return (
    <DetailPage
      key={paper.slug}
      back={{ id: 'publications', label: 'All research' }}
      title={paper.title}
      lead={paper.summary}
      word={paper.short}
      backdrop={paper.backdrop}
      scene={paper.scene}
      status={<p className={`status ${paper.published ? '' : 'status-draft'}`}>{paper.status}</p>}
      hero={
        <>
          <dl className="paper-facts">
            <div>
              <dt>Authors</dt>
              <dd>
                {paper.authors.map((author, i) => (
                  <span key={author}>
                    {i > 0 && ', '}
                    {author === profile.name ? <strong>{author}</strong> : author}
                  </span>
                ))}
              </dd>
            </div>
            <div><dt>Venue</dt><dd>{paper.venue}</dd></div>
            <div><dt>Year</dt><dd>{paper.year}</dd></div>
            {paper.doi && <div><dt>DOI</dt><dd className="break-all">{paper.doi}</dd></div>}
          </dl>
          <div className="mt-9 flex flex-wrap gap-4">
            {paper.doi && (
              <a href={`https://doi.org/${paper.doi}`} {...external} className="btn btn-solid">
                Open the paper (DOI) <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
            {paper.code && (
              <a href={paper.code} {...external} className="btn btn-solid">
                <GithubIcon size={18} /> View the code
              </a>
            )}
          </div>
        </>
      }
      next={{ to: `/publications/${next.slug}`, label: 'Next paper', title: next.title }}
    >
      <Block id="problem" title="The problem"><Prose paragraphs={paper.problem} /></Block>
      <Block id="approach" title="The approach"><Prose paragraphs={paper.approach} /></Block>
      <Block id="findings" title="What we found"><Prose paragraphs={paper.findings} /></Block>
      <Block id="matters" title="Why it matters"><Prose paragraphs={paper.matters} /></Block>
    </DetailPage>
  )
}
