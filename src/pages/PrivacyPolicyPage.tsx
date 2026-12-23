import { SEOHead } from '../components/seo/SEOHead'
import { siteData } from '../data'
import { telHref } from '../lib/contact'

/** Text supplied by the practice: "Notice of Privacy Practices", December 22, 2026. Don't reword it without their approval. */
const operations = [
  {
    term: 'Treatment',
    text: 'means providing, coordinating, or managing health care and related services by one or more health care providers. Examples of treatment would include crowns, fillings, teeth cleaning services, etc.',
  },
  {
    term: 'Payment',
    text: 'means such activities as obtaining reimbursement for services, confirming coverage, billing or collection activities, and utilization review. An example of this would be billing your dental plan for your dental services.',
  },
  {
    term: 'Health Care Operations',
    text: 'include the business aspects of running our practice, such as conducting quality assessment and improvement activities, auditing functions, cost-management analysis, and customer service. An example would include a periodic assessment of our documentation protocols, etc.',
  },
]

const disclosures = [
  'In addition, your confidential information may be used to remind you of an appointment (by phone or mail) or provide you with information about treatment options or other health-related services including release of information to friends and family members that are directly involved in your care or who assist in taking care of you.',
  'We will use and disclose your protected health information when we are required to do so by federal, state or local law. We may disclose your protected health information to public health authorities that are authorized by law to collect information, to a health oversight agency for activities authorized by law included but not limited to: response to a court or administrative order, if you are involved in a lawsuit or similar proceeding, response to a discovery request, subpoena, or other lawful process by another party involved in the dispute, but only if we have made an effort to inform you of the request or to obtain an order protecting the information the party has requested.',
  'We will release your protected health information if requested by a law enforcement official for any circumstance required by law. We may release your protected health information to a medical examiner or coroner to identify a deceased individual or to identify the cause of death. If necessary, we also may release information in order for funeral directors to perform their jobs. We may release protected health information to organizations that handle organ, eye or tissue procurement or transplantation, including organ donation banks, as necessary to facilitate organ or tissue donation and transplantation if you are an organ donor.',
  'We may use and disclose your protected health information when necessary to reduce or prevent a serious threat to your health and safety or the health and safety of another individual or the public. Under these circumstances, we will only make disclosures to a person or organization able to prevent the threat.',
  'We may disclose your protected health information if you are a member of U.S. or foreign military forces (including veterans) and if required by the appropriate authorities. We may disclose your protected health information to federal officials for intelligence and national security activities authorized by law. We may disclose protected health information to federal officials in order to protect the President, other officials or foreign heads of state, or to conduct investigations.',
  'We may disclose your protected health information to correctional institutions or law enforcement officials if you are an inmate or under the custody of a law enforcement official. Disclosure for these purposes would be necessary: (a) for the institution to provide health care services to you, (b) for the safety and security of the institution, and/or (c) to protect your health and safety or the health and safety of other individuals or the public. We may release your protected health information for workers’ compensation and similar programs.',
  'Any other uses and disclosures will be made only with your written authorization. You may revoke such authorization in writing and we are required to honor and abide by that written request, except to the extent that we have already taken actions relying on your authorization.',
]

const rights = [
  'The right to request restrictions on certain uses and disclosures of protected health information, including those related to disclosures to family members, other relatives, close personal friends, or any other person identified by you. We are, however, not required to agree to a requested restriction. If we do agree to a restriction, we must abide by it unless you agree in writing to remove it.',
  'The right to request to receive confidential communications of protected health information from us by alternative means or at alternative locations.',
  'The right to access, inspect and copy your protected health information.',
  'The right to request an amendment to your protected health information.',
  'The right to receive an accounting of disclosures of protected health information outside of treatment, payment and health care operations.',
  'The right to obtain a paper copy of this notice from us upon request.',
]

const duties = [
  'We are required by law to maintain the privacy of your protected health information and to provide you with notice of our legal duties and privacy practices with respect to protected health information.',
  'We are required to abide by the terms of the Notice of Privacy Practices currently in effect. We reserve the right to change the terms of our Notice of Privacy Practices and to make the new notice provisions effective for all protected health information that we maintain. Revisions to our Notice of Privacy Practices will be posted on the effective date and you may request a written copy of the Revised Notice from this office.',
  'You have the right to file a formal, written complaint with us at the address below, or with the Department of Health & Human Services, Office of Civil Rights, in the event you feel your privacy rights have been violated. We will not retaliate against you for filing a complaint.',
]

const phoneLink = 'font-semibold text-brand-800 underline underline-offset-4'

export function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead
        title="Notice of Privacy Practices | Amity Gentle Dental"
        description="How Amity Gentle Dental may use and disclose your medical information, and how you can get access to it."
        path="/privacy-policy"
      />
      <article className="mx-auto max-w-3xl space-y-4 px-4 py-16 leading-relaxed text-slate-700 sm:px-6 lg:px-8">
        <h1 className="text-h1">Notice of Privacy Practices</h1>
        <p className="font-semibold text-slate-900">Dr. Chester V. Clark Jr., DDS, MPH, PC</p>
        <p className="rounded-2xl bg-brand-50 p-6 font-semibold uppercase text-slate-900">
          This notice describes how medical information about you may be used and disclosed and how you can get access to
          this information. Please review it carefully.
        </p>
        <p>
          The Health Insurance Portability &amp; Accountability Act of 1996 (HIPAA) requires all health care records and
          other individually identifiable health information (protected health information) used or disclosed to us in
          any form, whether electronically, on paper, or orally, be kept confidential. This federal law gives you, the
          patient, significant new rights to understand and control how your health information is used. HIPAA provides
          penalties for covered entities that misuse personal health information. As required by HIPAA, we have prepared
          this explanation of how we are required to maintain the privacy of your health information and how we may use
          and disclose your health information.
        </p>

        <h2 className="text-h3 pt-6">How we may use and disclose your information</h2>
        <p>
          Without specific written authorization, we are permitted to use and disclose your health care records for the
          purposes of treatment, payment and health care operations.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          {operations.map((o) => (
            <li key={o.term}>
              <strong>{o.term}</strong> {o.text}
            </li>
          ))}
        </ul>
        {disclosures.map((p) => (
          <p key={p}>{p}</p>
        ))}

        <h2 className="text-h3 pt-6">Your rights</h2>
        <p>
          You have certain rights in regards to your protected health information, which you can exercise by presenting a
          written request to our Privacy Officer at the practice address listed below:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          {rights.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>

        <h2 className="text-h3 pt-6">Our duties and your right to complain</h2>
        {duties.map((p) => (
          <p key={p}>{p}</p>
        ))}

        <h2 className="text-h3 pt-6">Contact</h2>
        <p>For more information about our Privacy Practices, please contact:</p>
        <address className="not-italic">
          Amity Gentle Dental
          <br />
          439 E Thompson Street
          <br />
          Amity, AR 71921
          <br />
          <a className={phoneLink} href={telHref(siteData.phone)}>
            {siteData.phone}
          </a>
        </address>
        <p>For more information about HIPAA or to file a complaint:</p>
        <address className="not-italic">
          The U.S. Department of Health &amp; Human Services, Office of Civil Rights
          <br />
          200 Independence Avenue, S.W., Washington, D.C. 20201
          <br />
          <a className={phoneLink} href="tel:+18776966775">
            877-696-6775
          </a>{' '}
          (toll-free)
        </address>
      </article>
    </>
  )
}
