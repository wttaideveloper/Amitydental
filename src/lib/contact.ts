import { siteData } from '../data'

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

/** Opens the visitor's email app with the message filled in. Nothing is sent until they press Send. */
export function openEmailDraft(subject: string, lines: string[]) {
  const body = lines.join('\r\n')
  window.location.href = `mailto:${siteData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const address = `${siteData.address.line1}, ${siteData.address.city}, ${siteData.address.state} ${siteData.address.zip}`

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
