import { Download, Eye, FileText } from 'lucide-react'
import { patientFormsData, siteData } from '../../data'
import { telHref } from '../../lib/contact'

const buttonClass =
  'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-600'

/**
 * A form shows its preview and buttons once its `href` is filled in patientForms.json; until then patients are asked to call.
 * Each PDF in /public/forms has a preview picture beside it with the same name (.jpg).
 */
export function PatientFormsList() {
  const { downloads, notice, subtitle } = patientFormsData
  const anyMissing = downloads.some((f) => !f.href)

  return (
    <>
      {anyMissing ? null : <p className="text-body mb-6">{subtitle}.</p>}
      <ul className="grid gap-6 sm:grid-cols-2">
        {downloads.map((f) => {
          const es = f.language === 'Español'
          return (
            <li
              key={f.id}
              lang={es ? 'es' : 'en'}
              className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white"
            >
              {f.href ? (
                <img
                  src={f.href.replace('.pdf', '.jpg')}
                  alt=""
                  width={765}
                  height={612}
                  loading="lazy"
                  className="aspect-[16/9] w-full border-b border-slate-200 object-cover object-top"
                />
              ) : null}
              <div className="p-6">
                <div className="flex items-center gap-4">
                  <FileText className="h-6 w-6 shrink-0 text-brand-600" aria-hidden />
                  <div>
                    <p className="font-display text-xl font-bold text-slate-900">{f.label}</p>
                    <p className="text-sm text-slate-600">{f.language}{f.href ? ' · PDF' : ''}</p>
                  </div>
                </div>
                {f.href ? (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      className={`${buttonClass} bg-brand-600 text-white hover:bg-brand-800`}
                      href={f.href}
                      download
                      aria-label={`${es ? 'Descargar' : 'Download'}: ${f.label}`}
                    >
                      <Download className="h-4 w-4" aria-hidden />
                      {es ? 'Descargar' : 'Download'}
                    </a>
                    <a
                      className={`${buttonClass} border-2 border-brand-200 text-brand-700 hover:border-brand-600`}
                      href={f.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${es ? 'Ver e imprimir' : 'View and print'}: ${f.label}`}
                    >
                      <Eye className="h-4 w-4" aria-hidden />
                      {es ? 'Ver e imprimir' : 'View and print'}
                    </a>
                  </div>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
      {anyMissing ? (
        <p className="text-body mt-6">
          Call{' '}
          <a className="font-semibold text-brand-800 underline" href={telHref(siteData.phone)}>
            {siteData.phone}
          </a>{' '}
          and we’ll get you the forms you need before your visit.
        </p>
      ) : (
        <p className="text-body mt-6">{notice}</p>
      )}
    </>
  )
}
