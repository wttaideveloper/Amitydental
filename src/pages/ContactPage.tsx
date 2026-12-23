import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SEOHead } from '../components/seo/SEOHead'
import { PageHeader } from '../components/ui/PageHeader'
import { PatientFormsList } from '../components/ui/PatientFormsList'
import { Section } from '../components/ui/Section'
import { SmsDisclaimer } from '../components/ui/SmsDisclaimer'
import { directionsUrl, mapEmbedUrl, openEmailDraft, telHref } from '../lib/contact'
import { officePhoto } from '../lib/images'
import { patientFormsData, siteData } from '../data'

type FormState = {
  name: string
  email: string
  phone: string
  message: string
}

const initial: FormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

function validate(s: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {}
  if (!s.name.trim()) errors.name = 'Required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)) errors.email = 'Enter a valid email.'
  if (!s.phone.trim()) errors.phone = 'Required.'
  if (!s.message.trim()) errors.message = 'Required.'
  return errors
}

function ReqLabel({ children, htmlFor }: { children: string; htmlFor: string }) {
  return (
    <label className="mb-1.5 block text-sm font-semibold text-slate-900" htmlFor={htmlFor}>
      {children} <span className="text-red-600">*</span>
    </label>
  )
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next = validate(form)
    setErrors(next)
    if (Object.keys(next).length) return
    openEmailDraft(`Website message from ${form.name}`, [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      '',
      form.message,
    ])
    setSubmitted(true)
  }

  return (
    <>
      <SEOHead
        title="Contact Us | Amity Gentle Dental"
        description="Contact Amity Gentle Dental, a biological dental practice in Amity, AR."
        path="/contact"
      />
      <PageHeader
        title="Contact Information & Forms"
        intro="Call, email, or send a message. We’re glad to help, in English or Spanish."
        image={officePhoto('reception-logo-wall')}
        imageAlt="Front desk at Amity Gentle Dental"
      />

      <div className="bg-page py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">Amity office</h2>
            <p className="mt-3 text-slate-700">
              {siteData.address.line1}
              {siteData.address.line2 ? `, ${siteData.address.line2}` : ''}
              <br />
              {siteData.address.city}, {siteData.address.state} {siteData.address.zip}
            </p>
            <p className="mt-4 text-slate-700">
              <span className="font-semibold text-slate-900">Phone:</span>{' '}
              <a className="text-brand-900 hover:underline" href={telHref(siteData.phone)}>
                {siteData.phone}
              </a>
            </p>
            <p className="mt-2 text-slate-700">
              <span className="font-semibold text-slate-900">Email:</span>{' '}
              <a className="text-brand-900 hover:underline" href={`mailto:${siteData.email}`}>
                {siteData.email}
              </a>
            </p>
            <a
              className="mt-5 inline-flex rounded-full bg-brand-600 px-6 py-2.5 font-semibold text-white hover:bg-brand-700"
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Directions
            </a>
            <div className="mt-8 aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-200">
              <iframe title="Amity AR map" className="h-full w-full" loading="lazy" src={mapEmbedUrl} />
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-brand-200 bg-white p-8 shadow-sm" role="status" aria-live="polite">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">One more step: press Send</h2>
                <p className="mt-3 text-slate-700">
                  Your message should now be open in your email app. We’ll receive it once you press Send there. If
                  nothing opened, call us at {siteData.phone} or email {siteData.email}.
                </p>
                <button
                  type="button"
                  className="mt-8 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                  onClick={() => {
                    setSubmitted(false)
                    setErrors({})
                  }}
                >
                  Back to the form
                </button>
              </div>
            ) : (
              <form className="space-y-5 rounded-[2rem] bg-white p-6 shadow-xl shadow-brand-900/10 sm:p-10" onSubmit={onSubmit} noValidate>
                <div>
                  <ReqLabel htmlFor="contact-name">Name</ReqLabel>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Name"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-brand-600"
                  />
                  {errors.name ? <p className="mt-1 text-sm text-red-600">{errors.name}</p> : null}
                </div>
                <div>
                  <ReqLabel htmlFor="contact-email">Email</ReqLabel>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Your Email"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-brand-600"
                  />
                  {errors.email ? <p className="mt-1 text-sm text-red-600">{errors.email}</p> : null}
                </div>
                <div>
                  <ReqLabel htmlFor="contact-phone">Phone Number</ReqLabel>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Phone Number"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-brand-600"
                  />
                  {errors.phone ? <p className="mt-1 text-sm text-red-600">{errors.phone}</p> : null}
                </div>
                <div>
                  <ReqLabel htmlFor="contact-message">Message</ReqLabel>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Message"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-brand-600"
                  />
                  {errors.message ? <p className="mt-1 text-sm text-red-600">{errors.message}</p> : null}
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-brand-600 py-3.5 font-semibold text-white hover:bg-brand-700"
                >
                  Write email
                </button>
                <p className="text-sm font-semibold">
                  <Link className="underline" to="/privacy-policy">
                    Privacy Policy
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <Section id="forms" title={patientFormsData.title}>
        <PatientFormsList />
      </Section>

      <SmsDisclaimer />
    </>
  )
}
