export type TreatmentArtKind =
  | 'filling'
  | 'implant'
  | 'airway'
  | 'sleep'
  | 'smoking'
  | 'xray'
  | 'gums'
  | 'cleaning'
  | 'laser'
  | 'crown'
  | 'extraction'
  | 'braces'
  | 'heart'

const LIME = '#a3e27a'

/** Molar outline in a 100×100 box */
const TOOTH =
  'M30 18C20 18 14 28 16 40C18 52 24 58 26 72C28 84 32 92 37 92C42 92 43 80 45 72C46 66 48 64 50 64C52 64 54 66 55 72C57 80 58 92 63 92C68 92 72 84 74 72C76 58 82 52 84 40C86 28 80 18 70 18C62 18 58 22 50 22C42 22 38 18 30 18Z'

function Tooth({ transform }: { transform?: string }) {
  return <path d={TOOTH} transform={transform} />
}

function Sparkle({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d="M0-8C1 -2 2 -1 8 0C2 1 1 2 0 8C-1 2-2 1-8 0C-2-1-1-2 0-8Z"
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={LIME}
      stroke="none"
    />
  )
}

function Art({ kind }: { kind: TreatmentArtKind }) {
  switch (kind) {
    case 'filling':
      return (
        <>
          <Tooth />
          <path d="M36 30Q50 40 64 30Q63 45 50 45Q37 45 36 30Z" fill={LIME} stroke={LIME} />
        </>
      )
    case 'implant':
      return (
        <>
          <path d="M30 8C20 8 15 17 17 28C19 38 24 42 26 48H74C76 42 81 38 83 28C85 17 80 8 70 8C62 8 58 12 50 12C42 12 38 8 30 8Z" />
          <path d="M38 52H62L58 92H42Z" stroke={LIME} />
          {[60, 68, 76, 84].map((y) => (
            <path key={y} d={`M${37 + (y - 52) / 10} ${y}H${63 - (y - 52) / 10}`} stroke={LIME} />
          ))}
        </>
      )
    case 'crown':
      return (
        <>
          <Tooth />
          <path d="M16 40C14 28 20 18 30 18C38 18 42 22 50 22C58 22 62 18 70 18C80 18 86 28 84 40" stroke={LIME} strokeWidth="7" />
          <Sparkle x={86} y={12} s={0.9} />
        </>
      )
    case 'extraction':
      return (
        <>
          <Tooth transform="translate(14 14) scale(0.72)" />
          <path d="M14 96H86" stroke={LIME} strokeDasharray="4 5" />
          <path d="M50 10V-2M42 6L50-2L58 6" stroke={LIME} transform="translate(0 6)" />
        </>
      )
    case 'xray':
      return (
        <>
          <rect x="8" y="8" width="84" height="84" rx="12" stroke={LIME} />
          <Tooth transform="translate(20 18) scale(0.6)" />
          <path d="M44 40V68M56 40V68" strokeOpacity=".55" strokeDasharray="3 4" />
        </>
      )
    case 'gums':
      return (
        <>
          <Tooth />
          <path d="M10 54Q30 46 50 58Q70 46 90 54" stroke={LIME} strokeWidth="5" />
          <path d="M88 10L64 46" stroke={LIME} />
          <circle cx="64" cy="46" r="3" fill={LIME} stroke="none" />
        </>
      )
    case 'cleaning':
      return (
        <>
          <Tooth />
          <Sparkle x={86} y={14} />
          <Sparkle x={14} y={70} s={0.7} />
          <Sparkle x={92} y={46} s={0.55} />
        </>
      )
    case 'laser':
      return (
        <>
          <Tooth transform="translate(-4 12) scale(0.8)" />
          <path d="M96 4L58 34" stroke={LIME} strokeWidth="4" />
          <path d="M96 4L58 34" stroke={LIME} strokeWidth="12" strokeOpacity=".25" />
          <circle cx="56" cy="36" r="4" fill={LIME} stroke="none" />
        </>
      )
    case 'smoking':
      return (
        <>
          <Tooth transform="translate(0 10) scale(0.88)" />
          <path d="M70 18C64 12 76 8 70 2M82 22C76 16 88 12 82 6" stroke={LIME} strokeOpacity=".8" />
          <path d="M36 34Q42 40 48 34M54 38Q60 44 66 38" strokeOpacity=".6" />
        </>
      )
    case 'braces':
      return (
        <>
          <Tooth transform="translate(-2 10) scale(0.55)" />
          <Tooth transform="translate(46 10) scale(0.55)" />
          <path d="M8 34Q50 42 92 34" stroke={LIME} />
          <rect x="17" y="30" width="10" height="9" rx="2" fill={LIME} stroke="none" />
          <rect x="65" y="31" width="10" height="9" rx="2" fill={LIME} stroke="none" />
        </>
      )
    case 'heart':
      return (
        <>
          <Tooth />
          <path d="M50 54C40 47 36 42 36 37C36 30 46 29 50 36C54 29 64 30 64 37C64 42 60 47 50 54Z" fill={LIME} stroke="none" />
        </>
      )
    case 'airway':
      return (
        <>
          <path d="M34 8C22 12 18 26 22 36L16 48L24 52L22 62C22 70 30 72 38 70L40 92" />
          <path d="M34 54C42 52 48 52 52 56" strokeOpacity=".6" />
          <path d="M54 30C66 22 78 38 92 30M54 46C68 38 80 54 94 46M54 62C66 54 78 70 92 62" stroke={LIME} strokeDasharray="1 6" strokeWidth="4" />
        </>
      )
    case 'sleep':
      return (
        <>
          <path d="M62 20A34 34 0 1 0 80 78A28 28 0 1 1 62 20Z" />
          <path d="M70 16H84L70 32H84" stroke={LIME} />
          <path d="M88 44H96L88 54H96" stroke={LIME} strokeWidth="2.5" />
        </>
      )
  }
}

/** A simple drawing of a treatment, for a video card (no photos) */
export function TreatmentArt({ kind, className }: { kind: TreatmentArtKind; className?: string }) {
  return (
    <svg
      viewBox="-6 -6 112 112"
      className={className}
      fill="none"
      stroke="#fff"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <Art kind={kind} />
    </svg>
  )
}
