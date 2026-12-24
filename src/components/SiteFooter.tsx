import { SITE_DOMAIN, builtPlatforms, profile } from '../data/portfolio';
import { BrandMark } from './BrandMark';

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--canvas)] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="group flex items-center gap-3">
          <BrandMark size={28} animateAmbient={false} />
          <div>
            <p className="font-display text-base font-extrabold tracking-tight text-[var(--ink)]">
              {profile.name}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
              {SITE_DOMAIN} · © {new Date().getFullYear()}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[var(--ink-muted)]">
          {builtPlatforms.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--coral)]"
            >
              {platform.displayUrl}
            </a>
          ))}
          <a href="#top" className="transition-colors hover:text-[var(--ink)]">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
