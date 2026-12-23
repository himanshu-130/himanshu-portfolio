import { Beam, Cross, Label, Lines, Slot, Tick } from './parts'

function Network({ x }: { x: number }) {
  const columns = [
    { x, ys: [150, 206, 262] },
    { x: x + 66, ys: [122, 178, 234, 290] },
    { x: x + 132, ys: [178, 234] },
  ]
  return (
    <>
      {columns.slice(0, -1).flatMap((from, c) =>
        from.ys.flatMap((y1) =>
          columns[c + 1].ys.map((y2) => (
            <path key={`${c}-${y1}-${y2}`} className="s-faint" d={`M${from.x} ${y1}L${columns[c + 1].x} ${y2}`} />
          )),
        ),
      )}
      {columns.flatMap((column, c) =>
        column.ys.map((y) => (
          <circle key={`${c}-${y}`} className={`f-deep s-saber neuron neuron-${c}`} cx={column.x} cy={y} r="11" />
        )),
      )}
    </>
  )
}

function Car({ x, y, className }: { x: number; y: number; className?: string }) {
  return (
    <g className={className}>
      <path className="f-text" d={`M${x} ${y}v-9a5 5 0 0 1 5-5h4l7-9h16l8 9h5a5 5 0 0 1 5 5v9z`} />
      <circle className="f-deep s-text" cx={x + 13} cy={y} r="5" />
      <circle className="f-deep s-text" cx={x + 38} cy={y} r="5" />
    </g>
  )
}

/** Paper 1: city and sensor data, AI model, pollution detected, signal timing changes */
export function SignalScene() {
  return (
    <>
      <Slot at={1}>
        <path className="f-hull s-line" d="M34 318V190h44v128M78 318V136h48v182M126 318V214h42v104" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} className={i % 3 === 1 ? 'f-saber' : 'f-mute'} x={90 + (i % 2) * 16} y={154 + Math.floor(i / 2) * 30} width="8" height="12" rx="1.500" />
        ))}
        <path className="s-line" d="M20 332h232" />
        <path className="s-text" d="M212 332V196" />
        <rect className="f-deep s-saber" x="196" y="166" width="32" height="32" rx="7" />
        <circle className="f-saber" cx="212" cy="182" r="5" />
        <circle className="s-saber ping ping-0" cx="212" cy="182" r="30" />
        <circle className="s-saber ping ping-1" cx="212" cy="182" r="30" />
        <path className="s-dim haze" d="M40 108q18-14 36 0t36 0 36 0" />
        <path className="s-dim haze haze-slow" d="M62 84q18-14 36 0t36 0 36 0" />
        <Label x={136}>City sensor data</Label>
      </Slot>

      <Beam to={2} d="M256 206H308" />
      <Slot at={2}>
        <Network x={326} />
        <Label x={392}>AI model</Label>
      </Slot>
      <Beam to={3} d="M476 206H530" />

      <Slot at={3}>
        <path className="s-saber" strokeWidth="11" d="M546 250a84 84 0 0 1 34-67.500" />
        <path className="s-text" strokeWidth="11" d="M590 176.500a84 84 0 0 1 64 -5" />
        <path className="s-alert" strokeWidth="11" d="M665 176a84 84 0 0 1 49 74" />
        <g className="needle">
          <path className="s-text" strokeWidth="4" d="M630 250v-58" />
        </g>
        <circle className="f-text" cx="630" cy="250" r="9" />
        <text className="t-alert" x="630" y="298" textAnchor="middle">Air quality: poor</text>
        <Label x={630}>Pollution detected</Label>
      </Slot>
      <Beam to={4} d="M724 206H772" />

      <Slot at={4}>
        <rect className="f-hull s-line" x="792" y="92" width="62" height="160" rx="20" />
        <path className="s-line" d="M823 252v80M780 332h154" />
        <circle className="f-mute" cx="823" cy="122" r="16" />
        <circle className="f-mute" cx="823" cy="172" r="16" />
        <circle className="f-saber glow" cx="823" cy="222" r="16" />
        <rect className="f-mute" x="878" y="104" width="12" height="136" rx="6" />
        <rect className="f-saber rise-4" x="878" y="120" width="12" height="120" rx="6" />
        <text className="t-small" x="884" y="268" textAnchor="middle">Green time</text>
        <Car x={862} y={326} className="drive" />
        <Label x={852}>Signal adjusts</Label>
      </Slot>
    </>
  )
}

/** Paper 2: highway traffic and weather, prediction, forecast chart, warning */
export function ForecastScene() {
  return (
    <>
      <Slot at={1}>
        <path className="s-line" d="M112 176L34 334M168 176l78 158" />
        <path className="s-text lane" strokeDasharray="14 12" d="M140 180v154" />
        <Car x={62} y={318} />
        <Car x={158} y={266} />
        <path className="f-hull s-text" d="M66 142a22 22 0 0 1 2-44 30 30 0 0 1 57-6 25 25 0 0 1 11 50z" />
        <path className="s-saber wind" d="M160 104h44q12 0 12-10t-10-10" />
        <path className="s-saber wind wind-slow" d="M160 124h66q12 0 12 10t-10 10" />
        <Label x={140}>Traffic and weather</Label>
      </Slot>

      <Beam to={2} d="M250 220H304" />
      <Slot at={2}>
        {[0, 1, 2].map((layer) => (
          <path key={layer} className={`f-hull s-saber layer layer-${layer}`} d={`M388 ${264 - layer * 48}l74 34-74 34-74-34z`} />
        ))}
        <Label x={388}>AI prediction</Label>
      </Slot>
      <Beam to={3} d="M470 220H522" />

      <Slot at={3}>
        <path className="s-line" d="M542 98v218h180" />
        <path className="s-alert" strokeDasharray="6 7" d="M542 160h180" />
        <text className="t-small" x="554" y="148">Unhealthy level</text>
        <path className="s-text" strokeWidth="4" d="M544 282l24-14 22 8 24-26 20 4" />
        <path className="s-saber chart-3" pathLength={1} strokeWidth="4" d="M634 254l22-32 22-10 34-74" />
        <path className="s-faint" d="M634 172v144" />
        <circle className="f-saber late-3" cx="712" cy="138" r="8" />
        <text className="t-small" x="588" y="340" textAnchor="middle">Past</text>
        <text className="t-small" x="678" y="340" textAnchor="middle">Forecast</text>
        <Label x={632}>Forecast chart</Label>
      </Slot>
      <Beam to={4} d="M730 220H776" />

      <Slot at={4}>
        <path className="s-line" strokeWidth="4" d="M800 332V120M924 332V120" />
        <rect className="f-hull s-line" x="786" y="104" width="152" height="112" rx="14" />
        <g className="glow">
          <path className="s-alert" strokeWidth="4" d="M862 124l25 44h-50z" />
          <path className="s-alert" strokeWidth="4" d="M862 140v12M862 159.500v.5" />
        </g>
        <text className="t-body" x="862" y="200" textAnchor="middle">Air alert</text>
        <path className="s-line" d="M776 332h172" />
        <Car x={836} y={326} />
        <Label x={862}>Early warning</Label>
      </Slot>
    </>
  )
}

/** RAG manuscript: answer sentences, evidence, verification, grounded or hallucinated */
export function RagScene() {
  return (
    <>
      <Slot at={1}>
        <rect className="f-hull s-line" x="30" y="96" width="204" height="226" rx="16" />
        <text className="t-small" x="52" y="128">AI answer</text>
        <rect className="s-saber" x="44" y="146" width="176" height="56" rx="10" />
        <text className="t-saber" x="58" y="180">A</text>
        <Lines x={82} y={161} widths={[122, 90]} className="f-text" />
        <rect className="s-text" x="44" y="220" width="176" height="56" rx="10" />
        <text className="t-body" x="58" y="254">B</text>
        <Lines x={82} y={235} widths={[114, 98]} className="f-text" />
        <Label x={132}>Answer sentences</Label>
      </Slot>

      <Beam to={2} d="M240 206H296" />

      <Slot at={2}>
        <path className="f-hull s-line" d="M326 82h126l26 26v210a10 10 0 0 1-10 10H326a10 10 0 0 1-10-10V92a10 10 0 0 1 10-10z" />
        <path className="s-line" d="M452 82v26h26" />
        <text className="t-small" x="334" y="116">Source</text>
        <Lines x={334} y={134} widths={[122, 104, 118]} />
        <rect className="f-saber stagger stagger-3" x="334" y="186" width="126" height="8" rx="4" />
        <Lines x={334} y={208} widths={[112, 122]} />
        <rect className="f-saber stagger stagger-7" x="334" y="244" width="98" height="8" rx="4" />
        <Lines x={334} y={266} widths={[118, 86, 108]} />
        <Label x={397}>Find evidence</Label>
      </Slot>

      <Beam to={3} d="M486 206H540" />

      <Slot at={3}>
        <circle className="f-hull s-line" cx="630" cy="196" r="82" />
        <Lines x={576} y={164} widths={[108, 84]} className="f-text" />
        <Lines x={576} y={216} widths={[108, 72]} className="f-saber" />
        <path className="s-shine scan" d="M630 122v148" />
        <path className="s-line" strokeWidth="8" d="M690 256l34 34" />
        <Label x={630}>Compare them</Label>
      </Slot>

      <Beam to={4} d="M718 196C742 196 736 144 762 144" />
      <Beam to={4} d="M718 196C742 196 736 252 762 252" />

      <Slot at={4}>
        <rect className="f-hull s-saber" x="768" y="112" width="166" height="64" rx="14" />
        <text className="t-body" x="786" y="138">A</text>
        <text className="t-saber" x="786" y="161">Grounded</text>
        <Tick x={908} y={144} />
        <rect className="f-hull s-alert" x="768" y="220" width="166" height="64" rx="14" />
        <text className="t-body" x="786" y="246">B</text>
        <text className="t-alert" x="786" y="269">Hallucinated</text>
        <Cross x={910} y={244} />
        <Label x={851}>Flag each one</Label>
      </Slot>
    </>
  )
}
