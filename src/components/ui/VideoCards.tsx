import { useRef, useState } from 'react'
import { Play, X } from 'lucide-react'
import { videosData, type SiteVideo } from '../../data'
import { videoEmbedUrl } from '../../lib/video'
import { TreatmentArt } from './TreatmentArt'

function Player({ video }: { video: SiteVideo }) {
  const embed = videoEmbedUrl(video.url)
  const className = 'aspect-video w-full rounded-3xl border-0 bg-black'
  return embed ? (
    <iframe
      title={video.title}
      src={embed}
      className={className}
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  ) : (
    <video src={video.url} className="mx-auto max-h-[78vh] max-w-full rounded-3xl bg-black" controls autoPlay playsInline />
  )
}

/** Cards for the videos with these ids (see data/videos.json); the player loads only after a visitor chooses one */
export function VideoCards({ ids }: { ids: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [playing, setPlaying] = useState<SiteVideo | null>(null)
  const videos = ids.flatMap((id) => videosData.items.find((v) => v.id === id) ?? [])

  return (
    <>
      <ul className={`grid gap-5 ${
          videos.length > 2 ? 'sm:grid-cols-2 lg:grid-cols-3' : videos.length > 1 ? 'md:grid-cols-2' : 'max-w-xl'
        }`}>
        {videos.map((v) => (
          <li key={v.id}>
            <button
              type="button"
              aria-label={`Play video: ${v.title}, ${v.label.toLowerCase()}`}
              onClick={() => {
                setPlaying(v)
                dialog.current?.showModal()
              }}
              className="group relative isolate block aspect-video w-full cursor-pointer overflow-hidden rounded-[2rem] bg-brand-900 text-left text-white focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
            >
              <span className="absolute inset-0 -z-20 bg-gradient-to-br from-brand-600 via-brand-800 to-brand-950" aria-hidden />
              <svg
                viewBox="0 0 400 225"
                preserveAspectRatio="none"
                className="absolute inset-0 -z-10 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
                aria-hidden
              >
                <path d="M-20 60 Q200 190 420 60" fill="none" stroke="#a3e27a" strokeOpacity=".35" strokeWidth="3" />
                <path d="M-20 25 Q200 165 420 25" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth="2" />
                <path d="M-20 95 Q200 215 420 95" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth="2" />
              </svg>
              <span className="absolute right-[5%] top-[6%] flex aspect-square h-[34%] items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 transition-transform duration-500 group-hover:scale-105" aria-hidden>
                <TreatmentArt kind={v.art} className="h-[72%] w-[72%]" />
              </span>
              <span className="absolute inset-x-5 bottom-5 flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-lime-400 text-brand-950 shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold leading-tight tracking-tight">{v.title}</span>
                  <span className="mt-1 block text-sm font-medium text-white/90">{v.label}</span>
                </span>
              </span>
            </button>
            {v.caption ? <p className="mt-3 px-2 text-sm text-slate-600">{v.caption}</p> : null}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={playing?.title ?? 'Video'}
        className="m-auto w-[min(94vw,68rem)] max-w-none bg-transparent backdrop:bg-brand-950/90"
        onClose={() => setPlaying(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        <div className="mb-3 flex justify-end">
          <button
            type="button"
            aria-label="Close video"
            onClick={() => dialog.current?.close()}
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white text-brand-900 transition-colors hover:bg-lime-400"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        {playing ? <Player video={playing} /> : null}
      </dialog>
    </>
  )
}
