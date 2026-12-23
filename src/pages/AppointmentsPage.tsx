import { useMemo, useState } from 'react'
import { SEOHead } from '../components/seo/SEOHead'
import { FormField } from '../components/ui/FormField'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { SmsDisclaimer } from '../components/ui/SmsDisclaimer'
import { openEmailDraft, telHref } from '../lib/contact'
import { officePhoto } from '../lib/images'
import { siteData } from '../data'

type FormState = {
  fullName: string
  email: string
  phone: string
  preferredDate: string
  preferredTime: string
  reason: string
  notes: string
  consent: boolean
}

const initial: FormState = {
  fullName: '',
  email: '',
  phone: '',
  preferredDate: '',
  preferredTime: '',
  reason: '',
  notes: '',
  consent: false,
}

function validate(s: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {}
  if (!s.fullName.trim()) errors.fullName = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)) errors.email = 'Enter a valid email.'
  if (!s.phone.trim()) errors.phone = 'Please enter a phone number.'
  if (!s.preferredDate) errors.preferredDate = 'Choose a preferred date.'
  if (!s.preferredTime) errors.preferredTime = 'Choose a preferred time.'
  if (!s.reason.trim()) errors.reason = 'Tell us what you need.'
  if (!s.consent) errors.consent = 'Please confirm you understand this is a request, not a booked appointment yet.'
  return errors
}

export function AppointmentsPage() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [snapshot, setSnapshot] = useState<FormState | null>(null)

  const summary = useMemo(() => snapshot ?? form, [snapshot, form])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next = validate(form)
    setErrors(next)
    if (Object.keys(next).length) {
      setSubmitted(false)
      return
    }
    openEmailDraft(`Appointment request from ${form.fullName}`, [
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Preferred date: ${form.preferredDate}`,
      `Preferred time: ${form.preferredTime}`,
      `Reason for visit: ${form.reason}`,
      ...(form.notes ? ['', form.notes] : []),
    ])
    setSnapshot(form)
    setSubmitted(true)
  }

  return (
    <>
      <SEOHead
        title="Appointment | Amity Gentle Dental"
        description="Request an appointment with a biological dentist at Amity Gentle Dental in Amity, AR. Our team will follow up to confirm availability."
        path="/appointments"
      />
      <PageHeader
        title="Request an appointment"
        intro="Tell us your preferred time and reason for visiting, and we’ll contact you to confirm."
        image={officePhoto('front-desk-entrance')}
        imageAlt="Check-in counter at Amity Gentle Dental"
      />

      <div className="bg-page py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">Office details</h2>
            <p className="mt-3 text-slate-600">
              {siteData.address.line1}
              {siteData.address.line2 ? `, ${siteData.address.line2}` : ''}
              <br />
              {siteData.address.city}, {siteData.address.state} {siteData.address.zip}
            </p>
            <p className="mt-4 text-slate-600">
              Phone:{' '}
              <a className="font-semibold text-brand-800 hover:underline" href={telHref(siteData.phone)}>
                {siteData.phone}
              </a>
            </p>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-slate-900">Hours</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {siteData.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="text-slate-900">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div
                className="rounded-2xl border border-brand-200 bg-white p-8 shadow-sm"
                role="status"
                aria-live="polite"
              >
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">One more step: press Send</h2>
                <p className="mt-3 text-slate-700">
                  Your request should now be open in your email app. We’ll receive it once you press Send there. If
                  nothing opened, call us at {siteData.phone}.
                </p>
                <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-slate-600">
                  <li>
                    Preferred date:{' '}
                    <strong className="text-slate-900">{summary.preferredDate}</strong>
                  </li>
                  <li>
                    Preferred time:{' '}
                    <strong className="text-slate-900">{summary.preferredTime}</strong>
                  </li>
                </ul>
                <Button
                  className="mt-8"
                  variant="secondary"
                  onClick={() => {
                    setSubmitted(false)
                    setSnapshot(null)
                    setErrors({})
                  }}
                >
                  Back to the form
                </Button>
              </div>
            ) : (
              <form className="space-y-5 rounded-[2rem] bg-white p-6 shadow-xl shadow-brand-900/10 sm:p-10" onSubmit={onSubmit} noValidate>
                <FormField label="Full name" htmlFor="appt-name" error={errors.fullName}>
                  <input
                    id="appt-name"
                    name="fullName"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none ring-brand-600/0 transition focus:ring-2 focus:ring-brand-600"
                  />
                </FormField>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Email" htmlFor="appt-email" error={errors.email}>
                    <input
                      id="appt-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none ring-brand-600/0 transition focus:ring-2 focus:ring-brand-600"
                    />
                  </FormField>
                  <FormField label="Phone" htmlFor="appt-phone" error={errors.phone} hint="We’ll only use this to confirm your visit.">
                    <input
                      id="appt-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none ring-brand-600/0 transition focus:ring-2 focus:ring-brand-600"
                    />
                  </FormField>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Preferred date" htmlFor="appt-date" error={errors.preferredDate}>
                    <input
                      id="appt-date"
                      name="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none ring-brand-600/0 transition focus:ring-2 focus:ring-brand-600"
                    />
                  </FormField>
                  <FormField label="Preferred time" htmlFor="appt-time" error={errors.preferredTime}>
                    <select
                      id="appt-time"
                      name="preferredTime"
                      value={form.preferredTime}
                      onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none ring-brand-600/0 transition focus:ring-2 focus:ring-brand-600"
                    >
                      <option value="">Select a window</option>
                      <option value="Morning">Morning</option>
                      <option value="Midday">Midday</option>
                      <option value="Afternoon">Afternoon</option>
                    </select>
                  </FormField>
                </div>
                <FormField label="Reason for visit" htmlFor="appt-reason" error={errors.reason}>
                  <input
                    id="appt-reason"
                    name="reason"
                    value={form.reason}
                    onChange={(e) => setForm({ ...form, reason: e.target.value })}
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none ring-brand-600/0 transition focus:ring-2 focus:ring-brand-600"
                    placeholder="Cleaning, tooth pain, consultation…"
                  />
                </FormField>
                <FormField label="Notes (optional)" htmlFor="appt-notes">
                  <textarea
                    id="appt-notes"
                    name="notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none ring-brand-600/0 transition focus:ring-2 focus:ring-brand-600"
                  />
                </FormField>
                <div>
                  <label className="flex items-start gap-3 text-sm text-slate-700" htmlFor="appt-consent">
                    <input
                      id="appt-consent"
                      name="consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
                    />
                    <span>
                      I understand this form is a request. Final scheduling happens after staff confirmation.
                    </span>
                  </label>
                  {errors.consent ? (
                    <p className="mt-2 text-sm text-red-600">{errors.consent}</p>
                  ) : null}
                </div>
                <Button type="submit" className="w-full sm:w-auto">
                  Write request email
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      <SmsDisclaimer />
    </>
  )
}
