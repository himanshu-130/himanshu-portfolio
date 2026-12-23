// Every project here gets a card on the home page and its own page at /projects/<slug>.
// Facts and figures come from each project's own repository. Leave `live` or `github` out when there is none.

import type { SceneId } from '../scenes'
import type { BackdropId } from '../components/Backdrop'

export interface Project {
  slug: string
  title: string
  /** Short form for the big background word and the next-project link */
  short: string
  tagline: string
  status?: string
  stack: string[]
  live?: string
  github?: string
  /** Shown beside the buttons, for anything a visitor should know before clicking */
  note?: string
  related?: { label: string; to: string }
  scene: SceneId
  backdrop: BackdropId
  what: string[]
  how: { title: string; text: string }[]
  features: { title: string; text: string }[]
  lessons: { challenge: string; learned: string }[]
}

export const projects: Project[] = [
  {
    slug: 'mochi',
    title: 'Mochi',
    short: 'Mochi',
    tagline: 'Full songs, famous previews and official music videos, in one player.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite', 'JWT'],
    live: 'https://mochi-music-app.vercel.app',
    github: 'https://github.com/himanshu-130/mochi-music-app',
    note: 'The free server sleeps when idle, so the first load can take about a minute.',
    scene: 'mochi',
    backdrop: 'waves',
    what: [
      'Mochi is a full-stack music app with three kinds of music. Jamendo provides complete tracks by independent artists, iTunes provides 30-second previews of famous songs, and YouTube provides official music videos.',
      'Anyone can browse and play as a guest. Logging in adds favourites, playlists and a listening history. It is a non-commercial project, hosted by a small green slime called Mochi.',
    ],
    how: [
      { title: 'Search', text: 'You type a title, artist or album. The React client waits for a pause in your typing, then asks the Express server.' },
      { title: 'Ask the source', text: 'The server talks to Jamendo, iTunes or YouTube through one shared interface. API keys stay on the server and never reach the browser.' },
      { title: 'Play', text: 'Audio streams straight from the provider to your browser, and videos play in YouTube’s own embedded player. The server never downloads or stores music.' },
      { title: 'Save', text: 'Accounts, favourites, playlists and history are kept in SQLite. Those routes need a login token.' },
    ],
    features: [
      { title: 'One queue for everything', text: 'Songs, previews and videos can share a queue or a playlist, with reorder, shuffle and repeat.' },
      { title: 'Favourites and playlists', text: 'Create, rename and delete playlists, and play a whole one in a click.' },
      { title: 'Honest labels', text: 'Every preview is marked “30s preview” and credited to iTunes. It is never presented as a full song.' },
      { title: 'Accounts', text: 'Register, log in and change your password. A password change logs out every other device.' },
      { title: 'Media keys', text: 'Keyboard shortcuts, media keys and lock-screen controls work with the player.' },
      { title: 'Keeps going', text: 'When a stream fails, the player skips to the next song by itself.' },
    ],
    lessons: [
      {
        challenge: 'An audio file and a YouTube video play in completely different ways, but they had to share one queue.',
        learned: 'Put the playback rules in one engine that knows nothing about React. Starting a video always stops the audio, and the other way round, so two things never play at once.',
      },
      {
        challenge: 'Free music APIs have tight limits. iTunes allows about 20 searches a minute and YouTube about 100 a day, for the whole server.',
        learned: 'Remember repeated searches for a few minutes, and keep the sources independent. If one runs out, only its tab shows an error.',
      },
      {
        challenge: 'On free hosting the database file is wiped whenever the server restarts, so demo accounts can disappear.',
        learned: 'Storage is part of the design, not a detail for deployment day. Data that has to last needs a hosted database or a persistent disk.',
      },
    ],
  },
  {
    slug: 'ai-debate-arena',
    title: 'AI Debate Arena',
    short: 'Debate',
    tagline: 'Qwen and Gemini take opposite sides of your topic and argue it out live.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite', 'Groq API', 'Gemini API'],
    github: 'https://github.com/himanshu-130/ai-debate-arena',
    note: 'No public demo yet. The README explains how to run it locally.',
    scene: 'debate',
    backdrop: 'versus',
    what: [
      'You choose a topic and two AI models debate it. Qwen, served by Groq, takes one side and Google’s Gemini takes the other. They argue over a fixed number of rounds while the text streams in word by word.',
      'At the end a judge scores both sides on logic, evidence and style, and you can cast your own vote beside the verdict. The debaters argue whichever side they are given and can get facts wrong, so it is for fun and practice, not advice.',
    ],
    how: [
      { title: 'Set the topic', text: 'The server screens the topic first. It then checks that enough of today’s free quota is left to finish the whole debate, before spending any of it.' },
      { title: 'Argue in rounds', text: 'Each turn sends the topic, the speaker’s persona, the opponent’s last reply and a short summary of the speaker’s own points. It never sends the full transcript.' },
      { title: 'Stream the words', text: 'Replies arrive through Server-Sent Events and are released at reading speed. Pressing Stop ends the debate and the spending together.' },
      { title: 'Judge', text: 'The judge sees “FOR” and “AGAINST”, never the model names, because it may be one of the debaters.' },
    ],
    features: [
      { title: 'Three to five rounds', text: 'From opening statement to rebuttal to closing, with the length fixed before it starts.' },
      { title: 'Live streaming', text: 'Both sides appear word by word, and a Stop button keeps what has been said.' },
      { title: 'A scored verdict', text: 'Logic, evidence and style are scored for each side, with a short written reason.' },
      { title: 'Daily limits', text: 'Guests and accounts each get a set number of debates a day, so free quotas are shared fairly.' },
      { title: 'Private until shared', text: 'A debate can only be opened by others after you copy its share link.' },
      { title: 'Optional accounts', text: 'Log in to keep a history of your debates.' },
    ],
    lessons: [
      {
        challenge: 'Groq can finish a whole turn in under a second, far faster than anyone reads.',
        learned: 'Faster is not always better. Pacing the text to reading speed means Stop keeps only what the visitor saw, and no quota goes to turns nobody watched.',
      },
      {
        challenge: 'The judge can be the same model as one of the debaters.',
        learned: 'Take away what it could be biased by. The judge only ever sees two unnamed sides.',
      },
      {
        challenge: 'Models do not always return a clean scorecard.',
        learned: 'Validate everything a model returns. If the scores cannot be read, none are made up and the visitor’s vote decides.',
      },
    ],
  },
  {
    slug: 'grievance-redressal-system',
    title: 'Grievance Redressal System',
    short: 'Grievance',
    tagline: 'Student complaints with an owner, a deadline and a visible trail.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'SQLite'],
    github: 'https://github.com/himanshu-130/grievance-redressal-system',
    scene: 'grievance',
    backdrop: 'stack',
    what: [
      'A full-stack web app for handling complaints. Students submit them, departments resolve them against a deadline, and administrators oversee everything.',
      'The aim is that a complaint never goes quiet. It always has a department, a due date and a status that the student can check.',
    ],
    how: [
      { title: 'Submit', text: 'A student picks a category and priority, describes the problem and can attach an image or PDF. The complaint gets a tracking ID.' },
      { title: 'Route', text: 'The category decides the department and the priority sets the due date: 2 days for high, 5 for medium and 10 for low.' },
      { title: 'Work', text: 'Staff move it from Pending to In Progress, then to Resolved or Rejected. A rejection needs a written remark.' },
      { title: 'Track', text: 'The tracking ID and email show the status and public remarks without logging in. Comments, ratings and staff names stay private.' },
    ],
    features: [
      { title: 'Three roles', text: 'Students, department staff and administrators each see only what they should.' },
      { title: 'Overdue flags', text: 'A complaint past its deadline is marked wherever it appears.' },
      { title: 'Full timeline', text: 'Status changes, comments and notifications stay with the complaint.' },
      { title: 'Admin tools', text: 'Reassignment, analytics charts, user management and CSV export of any filtered list.' },
      { title: 'Ratings', text: 'Students can rate how a complaint was handled once it is resolved.' },
      { title: 'Accessible interface', text: 'Dark and light themes, keyboard support and a reduced-motion mode.' },
    ],
    lessons: [
      {
        challenge: 'Three roles needed three different views of the same complaints.',
        learned: 'Keep access rules in one place. A single function decides what a user can see and every complaint query goes through it, so no page can forget the check.',
      },
      {
        challenge: 'People read tracking IDs aloud and type them by hand.',
        learned: 'Small details prevent mistakes. The IDs leave out look-alike characters such as 0 and O, or 1 and I.',
      },
      {
        challenge: 'Someone could guess IDs to find out which complaints exist.',
        learned: 'A complaint you are not allowed to see gives the same answer as one that does not exist.',
      },
    ],
  },
  {
    slug: 'rag-hallucination-detection',
    title: 'Sentence-Level Hallucination Detection in RAG',
    short: 'Grounding',
    tagline: 'Research code that checks an AI answer against its sources, one sentence at a time.',
    status: 'Research project, not published',
    stack: ['Python', 'PyTorch', 'Sentence Transformers', 'DeBERTa NLI', 'spaCy'],
    github: 'https://github.com/himanshu-130/csg-ragtruth-hallucination-detection',
    related: { label: 'Read about the manuscript', to: '/publications/rag-hallucination-ragtruth' },
    scene: 'grounding',
    backdrop: 'text',
    what: [
      'Retrieval-augmented generation (RAG) gives a language model documents to answer from. The model can still add sentences that those documents do not support. This pipeline looks for them.',
      'It is the code behind a research manuscript written with two co-authors, and it is evaluated on RAGTruth, a public dataset of AI answers with human-marked errors.',
    ],
    how: [
      { title: 'Split', text: 'Fixed rules cut each answer into sentences. Each sentence becomes one claim to check.' },
      { title: 'Retrieve', text: 'For every claim, the ten most similar pieces of evidence are found in the source that the answer was based on.' },
      { title: 'Compare', text: 'Two signals are blended: how similar the texts are, and whether a language-inference model thinks the evidence supports the claim.' },
      { title: 'Decide', text: 'A claim whose best score stays under the threshold is flagged as unsupported.' },
    ],
    features: [
      { title: 'No training needed', text: 'It uses existing public models as they are, with no fine-tuning.' },
      { title: 'No AI judge', text: 'A large language model is never asked to grade the answer.' },
      { title: 'Tuned once, tested once', text: 'Settings were chosen on a separate split, frozen, then run a single time on the test set.' },
      { title: 'Ablation study', text: 'Each signal is also tested alone, to see what the combination adds.' },
      { title: 'Error analysis', text: 'Scripts collect failure cases without changing any setting.' },
      { title: 'Documented limits', text: 'The repository lists what is not fully reproducible, and why.' },
    ],
    lessons: [
      {
        challenge: 'The test score is modest: a binary F1 of 0.267. It finds about half of the unsupported sentences and raises many false alarms.',
        learned: 'Over 90% of the test sentences are fine, so even a small false-alarm rate outweighs the real finds. Reporting that plainly is more useful than a flattering number.',
      },
      {
        challenge: 'It is tempting to keep adjusting settings until the test result looks better.',
        learned: 'Freeze the settings first. A test set only means something if you look at it once.',
      },
      {
        challenge: 'The separate contradiction check never fired at the chosen setting.',
        learned: 'A part that does nothing is still a finding, and it belongs in the write-up.',
      },
    ],
  },
  {
    slug: 'java-chat-application',
    title: 'Java Client-Server Chat Application',
    short: 'Sockets',
    tagline: 'A client and a server talking in real time over a TCP connection.',
    stack: ['Java', 'Socket Programming', 'TCP/IP'],
    note: 'The source code is not public yet.',
    scene: 'chat',
    backdrop: 'link',
    what: [
      'A chat application in Java where a client and a server exchange messages in real time.',
      'It is built on Java’s own sockets and I/O streams, so the networking is out in the open instead of hidden behind a framework.',
    ],
    how: [
      { title: 'Listen', text: 'The server opens a socket on a port and waits for someone to connect.' },
      { title: 'Connect', text: 'The client connects to that address and port, which sets up a TCP connection between them.' },
      { title: 'Exchange', text: 'Each side writes to an output stream and reads from an input stream. What one writes, the other reads.' },
      { title: 'Show', text: 'A message appears as soon as it arrives, so the conversation runs in real time.' },
    ],
    features: [
      { title: 'Client and server', text: 'Two separate programs with clearly different jobs.' },
      { title: 'Real-time messages', text: 'The connection stays open, so there is no refreshing or polling.' },
      { title: 'Reliable delivery', text: 'TCP keeps the bytes complete and in order.' },
      { title: 'Plain Java', text: 'Sockets and I/O streams from the standard library.' },
    ],
    lessons: [
      {
        challenge: 'TCP delivers a stream of bytes, not separate messages.',
        learned: 'Both sides have to agree on where one message ends and the next begins.',
      },
      {
        challenge: 'Reading from a socket waits until something arrives.',
        learned: 'Sending and receiving need to be thought about separately, or one ends up blocking the other.',
      },
    ],
  },
]

export const findProject = (slug?: string) => projects.find((p) => p.slug === slug)
