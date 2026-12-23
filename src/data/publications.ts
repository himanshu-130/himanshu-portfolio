// Every entry gets a row on the home page and its own page at /publications/<slug>.
// Authors, venue and dates of the two IEEE papers match their DOI records.
// `doi` is only for published work. The RAG paper is a manuscript: do not call it published.

import type { SceneId } from '../scenes'
import type { BackdropId } from '../components/Backdrop'

export interface Publication {
  slug: string
  title: string
  short: string
  published: boolean
  status: string
  authors: string[]
  venue: string
  venueShort: string
  year: string
  doi?: string
  code?: string
  summary: string
  scene: SceneId
  backdrop: BackdropId
  problem: string[]
  approach: string[]
  findings: string[]
  matters: string[]
}

const ICEECT =
  '2024 International Conference on Electrical, Electronics and Computing Technologies (ICEECT), Greater Noida, India'

export const publications: Publication[] = [
  {
    slug: 'minimizing-air-pollution-ai',
    title: 'Minimizing Air Pollution Using Artificial Intelligence',
    short: 'Cleaner air',
    published: true,
    status: 'Published',
    authors: ['Rohan Gupta', 'Ambarish Manna', 'Himanshu Sharma', 'Priyansh Pandit', 'Sandip Pan'],
    venue: ICEECT,
    venueShort: 'IEEE ICEECT 2024',
    year: '2024',
    doi: '10.1109/ICEECT61758.2024.10739165',
    summary: 'Using traffic predictions and air quality data to decide how long a signal stays green.',
    scene: 'signal',
    backdrop: 'smog',
    problem: [
      'Air pollution on city highways harms the people who live and travel along them. The paper focuses on one main cause: traffic congestion.',
    ],
    approach: [
      'We studied traffic volumes on city highways and used machine learning to predict them.',
      'The proposed system combines those predictions with Air Quality Index (AQI) data and adjusts traffic signal timing to match, giving a green light more time where it helps most.',
    ],
    findings: [
      'The results show how machine learning can be used to predict traffic, and how AI can be used to set green-light times.',
      'The paper presents better traffic flow, less congestion and cleaner air as potential benefits of such a system, not as an effect already measured in a city.',
    ],
    matters: [
      'Traffic signals are already on every major road. If their timing can respond to traffic and air quality, a city could act on pollution with equipment it already has.',
    ],
  },
  {
    slug: 'air-pollution-prediction-highways',
    title: 'Air Pollution Prediction Systems in City Highways Using Artificial Intelligence',
    short: 'Forecasting',
    published: true,
    status: 'Published',
    authors: ['Rohan Gupta', 'Ambarish Manna', 'Himanshu Sharma', 'Priyansh Pandit', 'Sandip Pan', 'Yuvraj Singh'],
    venue: ICEECT,
    venueShort: 'IEEE ICEECT 2024',
    year: '2024',
    doi: '10.1109/ICEECT61758.2024.10739234',
    summary: 'Training machine learning models to forecast air quality along city highways.',
    scene: 'forecast',
    backdrop: 'road',
    problem: [
      'People near busy city highways breathe polluted air, and a reading taken now only describes the air now. Planning ahead needs a forecast.',
    ],
    approach: [
      'The work follows four steps: collect the data, clean it, analyse it and develop the models. Several machine learning models are trained along the way.',
      'An interactive model then shows the Air Quality Index (AQI) for a particular region.',
    ],
    findings: [
      'The paper describes pollution patterns on city roads and presents an AI-based framework for predicting and managing air quality.',
    ],
    matters: [
      'A forecast gives people time to act. The paper points to environmental health and city traffic management as the areas that could use it.',
    ],
  },
  {
    slug: 'rag-hallucination-ragtruth',
    title: 'Detecting Hallucinations in RAG at the Sentence Level: A Semantic Grounding Study on RAGTruth',
    short: 'Grounded?',
    published: false,
    status: 'Research manuscript',
    authors: ['Inakshi Garg', 'Himanshu Sharma', 'Sandip Pan'],
    venue: 'None yet. This is a research manuscript and has not been published.',
    venueShort: 'Not published',
    year: '2026',
    code: 'https://github.com/himanshu-130/csg-ragtruth-hallucination-detection',
    summary: 'Checking every sentence of an AI answer against the documents it was based on.',
    scene: 'rag',
    backdrop: 'text',
    problem: [
      'Retrieval-augmented generation (RAG) gives an AI model real documents to answer from. It still sometimes writes sentences that those documents do not support. These are called hallucinations.',
      'Marking a whole answer as wrong does not help much when only one sentence is. We asked whether each sentence could be checked by itself.',
    ],
    approach: [
      'Every answer is split into sentences. For each one, the method finds the ten closest pieces of evidence in the source document.',
      'It then combines two signals: how similar the sentence and the evidence are, and whether a language-inference model says the evidence supports the sentence. A low combined score means the sentence is flagged.',
      'The study uses RAGTruth, a public dataset where people have marked the unsupported parts of AI answers. Nothing is trained, and no large language model acts as a judge. Settings were chosen on one part of the data and tested once on another.',
    ],
    findings: [
      'On the held-out test set the method reached a binary F1 of 0.267, with a precision of 0.183 and a recall of 0.495. It finds about half of the unsupported sentences, but fewer than one in five of the sentences it flags are real problems.',
      'Using both signals worked better than either alone. After the same tuning, similarity alone reached 0.240 and language inference alone 0.218. A separate check for contradictions never fired at the chosen setting.',
    ],
    matters: [
      'People are more likely to trust an AI answer if they can see which sentences have support. These results show how far simple, training-free checks get on that problem, and that there is still a long way to go.',
    ],
  },
]

export const findPublication = (slug?: string) => publications.find((p) => p.slug === slug)
