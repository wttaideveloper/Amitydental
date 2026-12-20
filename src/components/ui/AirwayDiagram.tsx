const shapes = {
  open: {
    tongue: 'M98 292 C100 250 180 240 210 268 C226 290 222 330 188 342 C148 352 100 335 98 292 Z',
    palate: 'M182 226 C202 228 214 240 219 260',
    uvula: [219, 262],
  },
  blocked: {
    tongue: 'M112 296 C114 256 196 244 244 272 C270 290 268 330 226 344 C170 354 112 338 112 296 Z',
    palate: 'M182 226 C212 228 238 238 256 262',
    uvula: [257, 264],
  },
} as const

const label = 'fill-slate-900 font-sans text-[20px] font-semibold'

/** Side view of the head, drawn for this site: air passes freely, or the soft tissues close the airway */
function Airway({ blocked }: { blocked: boolean }) {
  const s = blocked ? shapes.blocked : shapes.open
  const [ux, uy] = s.uvula

  return (
    <div className="rounded-[2rem] bg-page p-5">
      <h3 className="text-h3">{blocked ? 'Sleep apnea' : 'Normal airway'}</h3>
      <svg
        viewBox="30 10 505 390"
        className="mt-3 h-auto w-full"
        role="img"
        aria-label={
          blocked
            ? 'Side view of a head: the soft palate and tongue have fallen back and block the airway'
            : 'Side view of a head: the airway behind the soft palate and tongue is open'
        }
      >
        <path
          d="M172 400 L168 348 C130 352 98 350 94 326 C92 312 98 306 92 298 C82 292 82 284 90 278 C80 272 80 262 90 254 C92 244 88 240 82 238 C58 236 46 224 56 210 C68 192 90 172 94 148 C90 70 150 22 230 24 C320 28 364 90 350 180 C344 230 318 260 314 300 L320 400 Z"
          className="fill-brand-100"
        />
        {/* The airway, from the nose to the throat */}
        <path
          d="M72 222 C90 196 130 188 190 192 C236 196 252 216 250 262 L248 400"
          fill="none"
          strokeWidth="34"
          className="stroke-white"
        />
        <path d="M96 228 L182 226" fill="none" strokeWidth="11" strokeLinecap="round" className="stroke-brand-300" />
        <path d={s.tongue} className="fill-brand-600" />
        <path d={s.palate} fill="none" strokeWidth="13" strokeLinecap="round" className="stroke-brand-800" />
        <circle cx={ux} cy={uy} r="8" className="fill-brand-800" />
        {blocked ? null : (
          <path
            d="M84 214 C100 196 140 190 190 193 C234 197 250 218 249 262 L247 380"
            fill="none"
            strokeWidth="4"
            strokeDasharray="2 12"
            strokeLinecap="round"
            className="stroke-lime-600"
          />
        )}
        {/* The circle marks where the airway stays open or closes */}
        <circle cx="244" cy="286" r="46" fill="none" strokeWidth="5" className="stroke-lime-600" />
        <g className="stroke-slate-700" strokeWidth="2">
          <path d="M206 232 L372 170" />
          <path d={`M${ux} ${uy} L372 236`} />
          <path d="M290 292 L372 306" />
        </g>
        <text x="378" y="174" className={label}>Soft palate</text>
        <text x="378" y="240" className={label}>Uvula</text>
        <text x="378" y="311" className={label}>{blocked ? 'Blocked airway' : 'Open airway'}</text>
      </svg>
    </div>
  )
}

export function AirwayDiagram({ caption }: { caption: string }) {
  return (
    <figure className="mt-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Airway blocked={false} />
        <Airway blocked />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">{caption}</figcaption>
    </figure>
  )
}
