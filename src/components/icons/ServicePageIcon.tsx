import { AlignCenter, HeartPulse, MoonStar, ScanLine, ShieldCheck, Smile, Sparkles } from 'lucide-react'

const icons = {
  scan: ScanLine,
  shield: ShieldCheck,
  sparkles: Sparkles,
  heart: HeartPulse,
  smile: Smile,
  align: AlignCenter,
  moon: MoonStar,
}

export function ServicePageIcon({ name }: { name: string }) {
  const Icon = icons[name as keyof typeof icons] ?? Sparkles
  return <Icon className="h-6 w-6" aria-hidden />
}
