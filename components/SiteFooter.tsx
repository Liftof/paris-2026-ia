import Image from 'next/image'
import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer className="pt-8 sm:pt-10 pb-6 sm:pb-8 border-t border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5 mb-4 sm:mb-5">
          <Link href="/methodologie" className="text-xs text-ink-3 hover:text-ink transition-colors">Méthodologie</Link>
          <Link href="/comparateur" className="text-xs text-ink-3 hover:text-ink transition-colors">Comparateur</Link>
          <Link href="/faq" className="text-xs text-ink-3 hover:text-ink transition-colors">FAQ</Link>
          <Link href="/a-propos" className="text-xs text-ink-3 hover:text-ink transition-colors">À propos</Link>
        </div>
        <p className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-xs text-ink-2 text-center leading-relaxed">
          <a href="https://piboum.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-7 hover:underline underline-offset-4">
            <Image src="/piboum.svg" width={18} height={18} alt="" unoptimized />
            <span>Un projet porté par <strong className="font-bold text-ink">PIBOUM</strong></span>
          </a>
          <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
          <a href="https://x.com/pierbapt" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-7 hover:underline underline-offset-4">
            <span className="font-semibold text-ink">Pierre-Baptiste Borges</span>
            <span>@pierbapt</span>
          </a>
        </p>
        <p className="text-xs text-ink-4 text-center mt-2">
          Labo indépendant sans affiliation politique. Analyse IA appliquée à des sources publiques.
        </p>
      </div>
    </footer>
  )
}
