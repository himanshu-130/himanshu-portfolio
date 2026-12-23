import { useEffect, useRef, useState, type ComponentType } from 'react'
import { Pause, Play } from 'lucide-react'
import { ChatScene, DebateScene, GrievanceScene, GroundingScene, MochiScene } from './projects'
import { ForecastScene, RagScene, SignalScene } from './publications'
import './scenes.css'

export type SceneId = 'mochi' | 'debate' | 'grievance' | 'grounding' | 'chat' | 'signal' | 'forecast' | 'rag'

/** `slots` says which part of the loop each caption covers, for example "23" for the middle half. */
const scenes: Record<SceneId, {
  Art: ComponentType
  alt: string
  captions: { slots: '1' | '2' | '3' | '4' | '23' | '34'; text: string }[]
}> = {
  mochi: {
    Art: MochiScene,
    alt: 'A search goes out to Jamendo, iTunes and YouTube, and the results come together in one music player.',
    captions: [
      { slots: '1', text: 'You search for a song, artist or album.' },
      { slots: '2', text: 'Mochi looks in three places: full tracks, short previews and official videos.' },
      { slots: '34', text: 'Whatever you pick plays in the same player.' },
    ],
  },
  debate: {
    Art: DebateScene,
    alt: 'A topic goes to two AI models, Qwen and Gemini, who argue in rounds until a judge scores them.',
    captions: [
      { slots: '1', text: 'You give them something to argue about.' },
      { slots: '23', text: 'Qwen and Gemini take opposite sides and answer each other, round by round.' },
      { slots: '4', text: 'A judge scores logic, evidence and style, then gives a verdict.' },
    ],
  },
  grievance: {
    Art: GrievanceScene,
    alt: 'A complaint form gets a tracking ID and a department, then a deadline, and ends as resolved.',
    captions: [
      { slots: '1', text: 'A student submits a complaint.' },
      { slots: '2', text: 'It gets a tracking ID and goes to the right department.' },
      { slots: '3', text: 'Its priority sets the deadline.' },
      { slots: '4', text: 'The student can follow every step until it is closed.' },
    ],
  },
  grounding: {
    Art: GroundingScene,
    alt: 'One sentence is compared with its ten closest facts, two signals are blended, and a low score is flagged.',
    captions: [
      { slots: '1', text: 'Take one sentence from the AI answer.' },
      { slots: '2', text: 'Find the ten closest facts in the source.' },
      { slots: '3', text: 'Ask two questions: is it similar, and does it support the claim?' },
      { slots: '4', text: 'If the score is too low, flag the sentence.' },
    ],
  },
  chat: {
    Art: ChatScene,
    alt: 'A client and a server connect over TCP. A message travels to the server and a reply comes back.',
    captions: [
      { slots: '1', text: 'The client connects to the server.' },
      { slots: '2', text: 'A message leaves as a stream of bytes.' },
      { slots: '3', text: 'The server reads it and answers.' },
      { slots: '4', text: 'The reply arrives over the same connection.' },
    ],
  },
  signal: {
    Art: SignalScene,
    alt: 'City sensor data feeds an AI model, which detects pollution, and a traffic signal changes its timing.',
    captions: [
      { slots: '1', text: 'Sensors collect traffic and air quality data.' },
      { slots: '2', text: 'A model learns the patterns in it.' },
      { slots: '3', text: 'It spots where pollution is building up.' },
      { slots: '4', text: 'The system acts: a signal stays green for longer to clear traffic.' },
    ],
  },
  forecast: {
    Art: ForecastScene,
    alt: 'Highway traffic and weather data feed an AI prediction, which becomes a forecast chart and then a warning.',
    captions: [
      { slots: '1', text: 'Highway traffic and weather data come in.' },
      { slots: '2', text: 'Trained models look for what comes next.' },
      { slots: '3', text: 'The result is a forecast of air quality.' },
      { slots: '4', text: 'If it looks unhealthy, people can be warned early.' },
    ],
  },
  rag: {
    Art: RagScene,
    alt: 'Two sentences from an AI answer are checked against a source. One is grounded, the other is flagged as hallucinated.',
    captions: [
      { slots: '1', text: 'An AI answer is split into sentences.' },
      { slots: '2', text: 'For each one, we look for evidence in the source.' },
      { slots: '3', text: 'The sentence and the evidence are compared.' },
      { slots: '4', text: 'With support it is grounded. Without support it is flagged.' },
    ],
  },
}

/** Looping explainer. Plays only while it is on screen. `bare` leaves out the captions and pause button. */
export function Scene({ id, bare = false }: { id: SceneId; bare?: boolean }) {
  const { Art, alt, captions } = scenes[id]
  const ref = useRef<HTMLElement>(null)
  const [onScreen, setOnScreen] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <figure ref={ref} className={`scene ${bare ? 'scene-bare' : ''} ${onScreen && !paused ? '' : 'is-paused'}`}>
      <div className="scene-view">
        <svg className="scene-art" viewBox="0 0 960 420" {...(bare ? { 'aria-hidden': true } : { role: 'img', 'aria-label': alt })}>
          <Art />
        </svg>
      </div>
      {!bare && (
        <>
          <button type="button" className="scene-pause" onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            {paused ? 'Play' : 'Pause'}
          </button>
          <figcaption>
            <ol className="scene-captions">
              {captions.map((caption) => (
                <li key={caption.slots}>
                  <span className="scene-bar" aria-hidden="true"><span className={`fill fill-${caption.slots}`} /></span>
                  {caption.text}
                </li>
              ))}
            </ol>
          </figcaption>
        </>
      )}
    </figure>
  )
}
