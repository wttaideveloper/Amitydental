import { SEOHead } from '../components/seo/SEOHead'
import { smsDisclaimerData } from '../data'

export function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Amity Gentle Dental"
        description="Privacy policy for Amity Gentle Dental."
        path="/privacy-policy"
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-h1">Privacy Policy</h1>
        <p className="mt-6 text-slate-700">
          Read our privacy policy at{' '}
          <a className="font-semibold text-brand-800 underline" href={smsDisclaimerData.privacyUrl}>
            biodentist.net/privacy-policy
          </a>
          .
        </p>
      </div>
    </>
  )
}
