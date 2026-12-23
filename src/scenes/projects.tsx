import { Beam, Label, Lines, Slot, Tick } from './parts'

/** Search, three sources, one player */
export function MochiScene() {
  const sources = [
    { y: 62, name: 'Jamendo', note: 'full tracks' },
    { y: 162, name: 'iTunes', note: '30s previews' },
    { y: 262, name: 'YouTube', note: 'music videos' },
  ]
  return (
    <>
      <Slot at={1}>
        <rect className="f-hull s-line" x="30" y="172" width="232" height="58" rx="29" />
        <circle className="s-saber" cx="62" cy="199" r="9" />
        <path className="s-saber" d="M69 206l8 8" />
        <g className="type-in">
          <text className="t-body" x="92" y="207">night drive</text>
        </g>
        <rect className="f-saber caret" x="188" y="188" width="3" height="26" rx="1.5" />
        <Label x={146}>Search once</Label>
      </Slot>

      <Beam to={2} d="M268 201C310 201 306 100 352 100" />
      <Beam to={2} d="M268 201H352" />
      <Beam to={2} d="M268 201C310 201 306 302 352 302" />

      <Slot at={2}>
        {sources.map((source, i) => (
          <g key={source.name}>
            <rect className="f-hull s-line" x="358" y={source.y} width="236" height="78" rx="14" />
            {i === 0 && [0, 1, 2, 3, 4].map((bar) => (
              <rect key={bar} className={`f-saber eq eq-${bar % 4}`} x={380 + bar * 8} y={source.y + 24} width="4" height="30" rx="2" />
            ))}
            {i === 1 && (
              <>
                <circle className="s-line" strokeWidth="4" cx="398" cy={source.y + 39} r="16" />
                <path className="s-saber" strokeWidth="4" d={`M398 ${source.y + 23}a16 16 0 0 1 16 16`} />
              </>
            )}
            {i === 2 && (
              <>
                <rect className="s-saber" x="378" y={source.y + 25} width="40" height="28" rx="6" />
                <path className="f-saber" d={`M393 ${source.y + 32}l12 7-12 7z`} />
              </>
            )}
            <text className="t-body" x="434" y={source.y + 36}>{source.name}</text>
            <text className="t-small" x="434" y={source.y + 57}>{source.note}</text>
          </g>
        ))}
        <Label x={476}>Three sources</Label>
      </Slot>

      <Beam to={3} d="M600 100C652 100 640 201 690 201" />
      <Beam to={3} d="M600 201H690" />
      <Beam to={3} d="M600 302C652 302 640 201 690 201" />

      <Slot at={3}>
        <rect className="f-hull s-line" x="698" y="92" width="232" height="248" rx="22" />
        <g className="spin">
          <circle className="f-deep s-line" cx="814" cy="182" r="62" />
          <circle className="s-faint" cx="814" cy="182" r="48" />
          <circle className="s-faint" cx="814" cy="182" r="36" />
          <path className="s-saber" d="M814 134a48 48 0 0 1 34 14" />
          <circle className="f-saber" cx="814" cy="182" r="17" />
          <circle className="f-deep" cx="814" cy="182" r="4" />
        </g>
        <rect className="f-mute" x="724" y="270" width="180" height="5" rx="2.5" />
        <rect className="f-saber play-bar" x="724" y="270" width="180" height="5" rx="2.5" />
        <path className="f-text" d="M803 296h7v24h-7zM818 296h7v24h-7z" />
        <path className="f-dim" d="M772 296v24l-18-12zM856 296v24l18-12z" />
        {/* Mochi, the slime who hosts the app */}
        <g className="bounce">
          <path className="f-saber" d="M718 92c0-24 12-40 30-40s30 16 30 40z" />
          <path className="f-shine" d="M731 66c3-5 7-7 11-7" />
          <circle className="f-deep" cx="740" cy="76" r="3.4" />
          <circle className="f-deep" cx="757" cy="76" r="3.4" />
          <path className="s-deep" d="M745 82q3.500 3 7 0" />
        </g>
        <Label x={814}>One player</Label>
      </Slot>
    </>
  )
}

/** Topic, two models arguing in rounds, judge */
export function DebateScene() {
  return (
    <>
      <Slot at={1}>
        <rect className="f-hull s-line" x="30" y="128" width="206" height="146" rx="16" />
        <text className="t-small" x="52" y="162">Your topic</text>
        <Lines x={52} y={184} widths={[162, 128]} className="f-text" />
        <circle className="s-saber" cx="196" cy="242" r="15" />
        <text className="t-saber" x="196" y="248" textAnchor="middle">?</text>
        <Label x={133}>Pick a topic</Label>
      </Slot>

      <Beam to={2} d="M242 201H296" />

      <Slot at={2}>
        <circle className="f-hull s-saber" cx="356" cy="262" r="42" />
        <circle className="f-saber" cx="343" cy="255" r="4" />
        <circle className="f-saber" cx="369" cy="255" r="4" />
        <path className="s-saber" d="M343 274h26" />
        <text className="t-body" x="356" y="334" textAnchor="middle">Qwen</text>
        <circle className="f-hull s-text" cx="624" cy="262" r="42" />
        <circle className="f-text" cx="611" cy="255" r="4" />
        <circle className="f-text" cx="637" cy="255" r="4" />
        <path className="s-text" d="M611 272q13 9 26 0" />
        <text className="t-body" x="624" y="334" textAnchor="middle">Gemini</text>
        <Label x={490}>Argue in rounds</Label>
      </Slot>

      <g className="say say-1">
        <path className="f-saber" d="M326 44h146a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12H372l-14 16v-16h-32a12 12 0 0 1-12-12V56a12 12 0 0 1 12-12z" />
        <Lines x={332} y={60} widths={[130, 92]} className="f-deep" />
      </g>
      <g className="say say-2">
        <path className="f-text" d="M508 88h146a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12h-32v16l-14-16H508a12 12 0 0 1-12-12v-30a12 12 0 0 1 12-12z" />
        <Lines x={514} y={104} widths={[128, 104]} className="f-deep" />
      </g>
      <g className="say say-3">
        <path className="f-saber" d="M326 134h122a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12h-74l-14 16v-16h-34a12 12 0 0 1-12-12v-30a12 12 0 0 1 12-12z" />
        <Lines x={332} y={150} widths={[106, 74]} className="f-deep" />
      </g>
      {[0, 1, 2].map((round) => (
        <circle key={round} className={`f-saber say say-${round + 1}`} cx={472 + round * 18} cy="262" r="5" />
      ))}

      <Beam to={4} d="M682 201H738" />

      <Slot at={4}>
        <rect className="f-hull s-line" x="746" y="76" width="184" height="262" rx="18" />
        <text className="t-body" x="838" y="112" textAnchor="middle">Judge</text>
        {[
          { name: 'Logic', a: 104, b: 84 },
          { name: 'Evidence', a: 78, b: 96 },
          { name: 'Style', a: 112, b: 90 },
        ].map((row, i) => (
          <g key={row.name}>
            <text className="t-small" x="768" y={144 + i * 52}>{row.name}</text>
            <rect className="f-saber grow-4" x="768" y={153 + i * 52} width={row.a} height="7" rx="3.5" />
            <rect className="f-text grow-4" x="768" y={165 + i * 52} width={row.b} height="7" rx="3.5" />
          </g>
        ))}
        <path className="s-line" d="M768 296h140" />
        <text className="t-small" x="768" y="322">Verdict</text>
        <Tick x={896} y={317} />
        <Label x={838}>Judge decides</Label>
      </Slot>
    </>
  )
}

/** Complaint, tracking ID and department, deadline, resolved */
export function GrievanceScene() {
  return (
    <>
      <Slot at={1}>
        <rect className="f-hull s-line" x="34" y="82" width="176" height="252" rx="16" />
        <text className="t-small" x="56" y="114">New complaint</text>
        <rect className="s-line" x="56" y="130" width="132" height="28" rx="7" />
        <rect className="s-line" x="56" y="170" width="132" height="86" rx="7" />
        <Lines x={68} y={186} widths={[102, 84, 58]} />
        <rect className="f-saber" x="56" y="274" width="132" height="36" rx="18" />
        <text className="t-deep" x="122" y="298" textAnchor="middle">Submit</text>
        <Label x={122}>Submit</Label>
      </Slot>

      <Beam to={2} d="M216 206H278" />

      <Slot at={2}>
        <path className="f-hull s-line" d="M302 128h164a14 14 0 0 1 14 14v26a14 14 0 0 0 0 28v26a14 14 0 0 1-14 14H302a14 14 0 0 1-14-14v-26a14 14 0 0 0 0-28v-26a14 14 0 0 1 14-14z" />
        <text className="t-small" x="384" y="164" textAnchor="middle">Tracking ID</text>
        <text className="t-saber" x="384" y="196" textAnchor="middle">GRV-2026-</text>
        <text className="t-saber" x="384" y="219" textAnchor="middle">7KQ2MX</text>
        <path className="s-line" d="M384 240v20M384 260H326v14M384 260v14M384 260h58v14" />
        <rect className="s-line" x="306" y="276" width="40" height="28" rx="7" />
        <rect className="f-saber" x="364" y="276" width="40" height="28" rx="7" />
        <rect className="s-line" x="422" y="276" width="40" height="28" rx="7" />
        <Label x={384}>Right department</Label>
      </Slot>

      <Beam to={3} d="M488 206H548" />

      <Slot at={3}>
        <circle className="f-hull s-line" cx="622" cy="206" r="66" />
        {[0, 90, 180, 270].map((angle) => (
          <path key={angle} className="s-line" d="M622 150v10" transform={`rotate(${angle} 622 206)`} />
        ))}
        <path className="s-saber arc-3" pathLength={1} strokeWidth="5" d="M622 140a66 66 0 1 1-62.800 45.600" />
        <path className="s-text" strokeWidth="3" d="M622 206v-24" />
        <path className="s-text hand" strokeWidth="3" d="M622 206v-42" />
        <text className="t-small" x="622" y="306" textAnchor="middle">Due in 2 days</text>
        <Label x={622}>Clear deadline</Label>
      </Slot>

      <Beam to={4} d="M696 206H752" />

      <Slot at={4}>
        <path className="s-line" d="M784 114v184" />
        {['Pending', 'In progress', 'Resolved'].map((name, i) => (
          <g key={name}>
            <circle className={i === 2 ? 'f-saber' : 'f-deep s-saber'} cx="784" cy={114 + i * 92} r="13" />
            <text className={i === 2 ? 't-saber' : 't-body'} x="814" y={120 + i * 92}>{name}</text>
          </g>
        ))}
        <path className="s-deep" strokeWidth="3" d="M778 298l4 5 8-10" />
        <Label x={846}>Resolved</Label>
      </Slot>
    </>
  )
}

/** The scoring pipeline: claims, top ten evidence, blended signals, threshold */
export function GroundingScene() {
  const evidence = [150, 138, 126, 120, 108, 100, 92, 84, 72, 62]
  return (
    <>
      <Slot at={1}>
        <rect className="f-hull s-line" x="34" y="92" width="190" height="230" rx="16" />
        <text className="t-small" x="56" y="124">AI answer</text>
        {[0, 1, 2].map((claim) => (
          <g key={claim} className={claim === 1 ? 'nudge' : undefined}>
            <rect className={claim === 1 ? 's-saber' : 's-faint'} x="50" y={140 + claim * 58} width="158" height="46" rx="9" />
            <Lines x={64} y={153 + claim * 58} widths={[124, 82]} gap={14} className={claim === 1 ? 'f-text' : 'f-mute'} />
          </g>
        ))}
        <Label x={129}>One sentence</Label>
      </Slot>

      <Beam to={2} d="M230 221H290" />

      <Slot at={2}>
        {evidence.map((width, i) => (
          <g key={i} className={`stagger stagger-${i}`}>
            <rect className="f-mute" x="302" y={98 + i * 23} width="160" height="11" rx="5.5" />
            <rect className={i < 3 ? 'f-saber' : 'f-dim'} x="302" y={98 + i * 23} width={width} height="11" rx="5.5" />
          </g>
        ))}
        <Label x={382}>Ten closest facts</Label>
      </Slot>

      <Beam to={3} d="M472 221H528" />

      <Slot at={3}>
        <rect className="f-hull s-line" x="544" y="92" width="50" height="190" rx="25" />
        <rect className="f-text rise-3" x="552" y="186" width="34" height="88" rx="17" />
        <rect className="f-hull s-line" x="642" y="92" width="50" height="190" rx="25" />
        <rect className="f-saber rise-3" x="650" y="142" width="34" height="132" rx="17" />
        <path className="s-line" d="M612 187h12M618 181v12" />
        <text className="t-small" x="569" y="312" textAnchor="middle">Similar?</text>
        <text className="t-small" x="667" y="312" textAnchor="middle">Supports?</text>
        <Label x={618}>Two signals</Label>
      </Slot>

      <Beam to={4} d="M702 187H752" />

      <Slot at={4}>
        <rect className="f-mute" x="772" y="92" width="14" height="230" rx="7" />
        <rect className="f-saber" x="772" y="92" width="14" height="168" rx="7" />
        <path className="s-text" strokeDasharray="6 6" d="M762 260h160" />
        <text className="t-body" x="806" y="150">Supported</text>
        <text className="t-small" x="806" y="246">Threshold</text>
        <text className="t-alert" x="806" y="298">Flagged</text>
        <g className="drop-4">
          <circle className="f-deep s-alert" strokeWidth="4" cx="779" cy="292" r="12" />
        </g>
        <Label x={846}>Pass or flag</Label>
      </Slot>
    </>
  )
}

/** Client and server exchanging messages over a TCP connection */
export function ChatScene() {
  const Window = ({ x, title }: { x: number; title: string }) => (
    <>
      <rect className="f-hull s-line" x={x} y="76" width="240" height="262" rx="16" />
      <path className="s-line" d={`M${x} 112h240`} />
      <circle className="f-dim" cx={x + 22} cy="94" r="4.500" />
      <circle className="f-dim" cx={x + 38} cy="94" r="4.500" />
      <text className="t-small" x={x + 120} y="99" textAnchor="middle">{title}</text>
    </>
  )
  const bytes = [0, 1, 2, 3, 4]
  return (
    <>
      <Slot at={1}>
        <Window x={30} title="Client" />
        <Window x={690} title="Server" />
        <path className="s-line" d="M286 172H674M286 252H674" />
        <text className="t-small" x="480" y="132" textAnchor="middle">TCP connection</text>
        <Label x={150}>Connect</Label>
      </Slot>

      <Beam to={2} d="M286 172H674" />
      <g className="slot slot-2">
        <path className="f-saber" d="M106 136h136a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H106a10 10 0 0 1-10-10v-28a10 10 0 0 1 10-10z" />
        <Lines x={112} y={150} widths={[122, 78]} gap={13} className="f-deep" />
        <Label x={480}>Bytes travel both ways</Label>
      </g>
      {bytes.map((i) => (
        <rect key={i} className={`f-shine byte-out byte-${i}`} x="290" y="166" width="12" height="12" rx="3" />
      ))}
      <g className="slot slot-3">
        <path className="f-saber" d="M714 136h136a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H714a10 10 0 0 1-10-10v-28a10 10 0 0 1 10-10z" />
        <Lines x={720} y={150} widths={[122, 78]} gap={13} className="f-deep" />
        <path className="f-text" d="M770 232h136a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H770a10 10 0 0 1-10-10v-28a10 10 0 0 1 10-10z" />
        <Lines x={776} y={246} widths={[104, 122]} gap={13} className="f-deep" />
      </g>
      <Beam to={4} d="M674 252H286" />
      {bytes.map((i) => (
        <rect key={i} className={`f-text byte-in byte-${i}`} x="658" y="246" width="12" height="12" rx="3" />
      ))}
      <g className="slot slot-4">
        <path className="f-text" d="M54 232h136a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H54a10 10 0 0 1-10-10v-28a10 10 0 0 1 10-10z" />
        <Lines x={60} y={246} widths={[104, 122]} gap={13} className="f-deep" />
        <Label x={810}>Reply</Label>
      </g>
    </>
  )
}
