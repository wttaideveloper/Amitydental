import { Link } from 'react-router-dom'
import { SEOHead } from '../components/seo/SEOHead'
import { navigationData, servicePagesData } from '../data'

const extra = [
  ...servicePagesData.data.map((s) => ({ to: `/services/${s.slug}`, label: s.title })),
  { to: '/patient-forms', label: 'Patient forms' },
  { to: '/privacy-policy', label: 'Privacy policy' },
]

export function SitemapPage() {
  return (
    <>
      <SEOHead title="Sitemap | Amity Gentle Dental" description="Sitemap for Amity Gentle Dental." path="/sitemap" />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-semibold text-slate-900">Sitemap</h1>
        <ul className="mt-8 space-y-2">
          {navigationData.items.map((n) => (
            <li key={n.id}>
              <Link className="text-brand-800 hover:underline" to={n.href}>
                {n.label}
              </Link>
            </li>
          ))}
          {extra.map((e) => (
            <li key={e.to}>
              <Link className="text-brand-800 hover:underline" to={e.to}>
                {e.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
