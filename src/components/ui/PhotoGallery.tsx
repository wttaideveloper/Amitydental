import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { officePhoto } from '../../lib/images'

type Photo = { file: string; alt: string }

const roundBtn =
  'flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-900 shadow-lg transition-colors hover:bg-lime-400 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-lime-400'

/** Mosaic of office photos; choosing one opens it full screen (arrow keys and Esc work) */
export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const current = photos[index]
  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length)

  return (
    <>
      <ul className="grid auto-rows-[11rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.file} className={i % 9 === 0 ? 'col-span-2 row-span-2' : i % 9 === 5 ? 'col-span-2' : ''}>
            <button
              type="button"
              aria-label={`View larger: ${p.alt}`}
              onClick={() => {
                setIndex(i)
                dialog.current?.showModal()
              }}
              className="group relative h-full w-full cursor-zoom-in overflow-hidden rounded-3xl bg-brand-100 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <img
                src={officePhoto(p.file)}
                alt=""
                width={1600}
                height={1066}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-800 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Office photos"
        className="m-auto w-[min(94vw,75rem)] max-w-none bg-transparent backdrop:bg-brand-950/90"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        <div className="relative">
          <img
            src={officePhoto(current.file)}
            alt={current.alt}
            width={1600}
            height={1066}
            className="max-h-[76vh] w-full rounded-3xl object-contain"
          />
          <button
            type="button"
            className={`${roundBtn} absolute right-3 top-3`}
            onClick={() => dialog.current?.close()}
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 text-white">
          <button type="button" className={roundBtn} onClick={() => step(-1)} aria-label="Previous photo">
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <p className="text-center text-sm sm:text-base" aria-live="polite">
            {current.alt}
          </p>
          <button type="button" className={roundBtn} onClick={() => step(1)} aria-label="Next photo">
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </dialog>
    </>
  )
}
