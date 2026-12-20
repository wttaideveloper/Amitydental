/** The 11-character id in a YouTube link */
function youtubeId(url: string) {
  return url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/)?.[1]
}

/** Player address for a YouTube or Vimeo link; null means the link is a video file (such as an MP4) */
export function videoEmbedUrl(url: string): string | null {
  const youtube = youtubeId(url)
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  return vimeo ? `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` : null
}

/** Still picture for a YouTube video; other links need their own `poster` */
export function videoPoster(url: string): string | undefined {
  const youtube = youtubeId(url)
  return youtube ? `https://i.ytimg.com/vi/${youtube}/hqdefault.jpg` : undefined
}
