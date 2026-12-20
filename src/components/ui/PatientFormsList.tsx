import { FileText } from 'lucide-react'
import { patientFormsData, siteData } from '../../data'
import { telHref } from '../../lib/contact'

/** A form shows a download link once its `href` is filled in patientForms.json; until then patients are asked to call. */
export function PatientFormsList() {
  const { downloads, notice, subtitle } = patientFormsData
  const anyMissing = downloads.some((f) => !f.href)

  return (
    <>
      {anyMissing ? null : <p className="text-body mb-6">{subtitle}.</p>}
      <ul className="grid gap-4 sm:grid-cols-2">
        {downloads.map((f) => (
          <li key={f.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <FileText className="h-6 w-6 shrink-0 text-brand-600" aria-hidden />
            <div>
              {f.href ? (
                <a className="font-semibold text-brand-800 underline" href={f.href} download>
                  {f.label}
                </a>
              ) : (
                <p className="font-semibold text-slate-900">{f.label}</p>
              )}
              <p className="text-sm text-slate-600">{f.language}</p>
            </div>
          </li>
        ))}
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
