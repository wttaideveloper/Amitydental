import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { navigationData, servicePagesData, siteData } from '../../data'
import { telHref } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Container } from './Container'
import { Logo } from './Logo'

const footerExplore = [
  ...navigationData.items.filter((n) => n.href !== '/').map((n) => ({ label: n.label, to: n.href })),
  ...servicePagesData.data.map((s) => ({ label: s.title, to: `/services/${s.slug}` })),
]

export function Footer() {
  const year = siteData.credit?.copyrightYear ?? new Date().getFullYear()
  const designer = siteData.credit?.designer ?? ''

  return (
    <footer className="text-white">
      <div className="bg-brand-950">
        <div>
          <Container className="section-y grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="text-left lg:col-span-4">
              <Logo variant="footer" />
              <p className="mt-4 text-sm leading-relaxed text-white/85">
                {siteData.practiceSubtitle}
              </p>
              <div className="mt-8 space-y-3 text-sm text-white/90">
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" aria-hidden />
                  <span>
                    {siteData.address.line1}
                    {siteData.address.line2 ? `, ${siteData.address.line2}` : ''}
                    <br />
                    {siteData.address.city}, {siteData.address.state} {siteData.address.zip}
                  </span>
                </p>
                <p className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" aria-hidden />
                  <a className="font-medium text-white hover:underline" href={telHref(siteData.phone)}>
                    {siteData.phone}
                  </a>
                </p>
                <p className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" aria-hidden />
                  <a className="font-medium text-white hover:underline" href={`mailto:${siteData.email}`}>
                    {siteData.email}
                  </a>
                </p>
              </div>
            </div>

            <nav className="text-left lg:col-span-5" aria-label="Footer">
              <p className="text-sm font-semibold text-lime-400">Explore</p>
              <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {footerExplore.map((l) => (
                  <li key={l.to}>
                    <Link className="text-sm font-medium text-white/80 transition hover:text-white" to={l.to}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="text-left lg:col-span-3">
              <p className="text-sm font-semibold text-lime-400">Office hours</p>
              <dl className="mt-5 space-y-2.5 text-sm text-white/90">
                {siteData.hours.map((h) => (
                  <div key={h.day}>
                    <dt className="font-semibold">{h.day}</dt>
                    <dd className="text-white/80">{h.hours}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                <Button to="/appointments" variant="onDark" size="sm" className="w-full border border-white/25 !bg-white/10 !text-white !shadow-none hover:!bg-white/20">
                  Book an appointment
                </Button>
              </div>
            </div>
          </Container>
        </div>
      </div>

      <div className="border-t border-white/10 bg-brand-950 px-4 py-8 text-center text-xs text-slate-100 sm:px-6">
        <Container>
          <p className="text-sm text-slate-200">
            Copyright © {year} {siteData.name}
            {designer ? ` | Designed & Developed by ${designer}` : ''}
          </p>
          <p className="mt-4 text-sm">
            <Link className="font-medium text-slate-300 underline-offset-2 hover:text-white hover:underline" to="/sitemap">
              Sitemap
            </Link>
            <span className="mx-3 text-slate-400">|</span>
            <Link
              className="font-medium text-slate-300 underline-offset-2 hover:text-white hover:underline"
              to="/privacy-policy"
            >
              Privacy Policy
            </Link>
          </p>
        </Container>
      </div>
    </footer>
  )
}
