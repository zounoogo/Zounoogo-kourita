import { site } from "@/data/site";
import { NavLinks } from "@/components/layout/NavLinks";
import { Socials } from "@/components/layout/Socials";
import { MailIcon, DownloadIcon } from "@/components/ui/Icons";

/**
 * Colonne de gauche :
 *  - desktop (lg+) : fixe, pleine hauteur, nom + titre + accroche en haut,
 *    navigation au centre, contact et réseaux sociaux en bas.
 *  - mobile / tablette : simple bloc d'introduction en haut de page
 *    (la navigation est reprise par MobileHeader).
 */
export function Sidebar() {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[46%] lg:max-w-md lg:flex-col lg:justify-between lg:py-12">
      <div>
        <p className="mb-3 font-mono text-sm text-accent">Bonjour, je suis</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {site.shortName}
        </h1>
        <p className="mt-3 text-lg font-semibold text-slate-lighter sm:text-xl">
          {site.role}
        </p>
        <p className="mt-4 max-w-xs text-slate leading-relaxed">{site.tagline}</p>
        <p className="mt-2 font-mono text-xs text-slate">{site.location}</p>

        {/* Navigation : visible seulement sur desktop */}
        <div className="mt-10 hidden lg:block">
          <NavLinks orientation="vertical" />
        </div>
      </div>

      {/* Contact : toujours visible dans la colonne fixe */}
      <div id="contact" className="mt-8 lg:mt-6">
        <p className="max-w-xs text-sm leading-relaxed text-slate">
          Ouvert à un <span className="text-accent">doctorat</span> ou à un poste
          de <span className="text-accent">ML/AI Engineer</span>.
        </p>
        <div className="mt-3 flex flex-col items-start gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-light transition-colors hover:text-accent"
          >
            <MailIcon width={16} height={16} />
            {site.email}
          </a>
          {site.resumeUrl && (
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-accent px-4 py-2 font-mono text-xs text-accent transition-colors hover:bg-accent/10"
            >
              <DownloadIcon width={14} height={14} />
              Télécharger mon CV
            </a>
          )}
        </div>
        <Socials className="mt-5" />
      </div>
    </header>
  );
}
