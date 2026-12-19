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
          <a href="https://piboum.com/" target="_blank" rel="noopener noreferrer" className="pb-stamp inline-flex items-center gap-1.5 min-h-7">
            <svg xmlns="http://www.w3.org/2000/svg" className="pb-tools" width="19" height="19" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path className="pb-ruler" fill="#075F4D" fillRule="evenodd" d="M5 5L96 96H5ZM25 52V76H49Z"/><path className="pb-ink" d="M19 10L66 57" fill="none" stroke="#ffcf4a" strokeWidth="6" strokeLinecap="round" strokeDasharray="66.47 68" strokeDashoffset="66.47" opacity="0"/><g transform="translate(26 4)"><g className="pb-nib"><g className="pb-pen"><g transform="rotate(-45) scale(1.56 0.95)"><path fill="#082F29" fillRule="evenodd" d="M-7 25L0 -2L7 25V91Q7 95 2 95H-2Q-7 95-7 91Z"/><path fill="#FFE2A1" fillRule="evenodd" d="M-7 25L0 0L7 25Z"/><path fill="#082F29" fillRule="evenodd" d="M-2.5 10L0 0L2.5 10Z"/><rect x="-7" y="24" width="14" height="58" rx="0" fill="#EF4321"/><rect x="-7" y="24" width="4" height="58" rx="0" fill="#FFC731"/><rect x="-7" y="82" width="14" height="5" rx="0" fill="#FFFAED"/></g></g></g></g></svg>
            <span>Un projet porté par <strong className="piboum-word text-ink">piboum</strong></span>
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
