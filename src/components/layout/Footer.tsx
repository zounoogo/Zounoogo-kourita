import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-navy-lighter/50 py-6 font-mono text-xs text-slate">
      <p>
        Conçu et développé par {site.name}. Construit avec Next.js, Tailwind CSS
        et Framer Motion, déployé sur Vercel.
      </p>
    </footer>
  );
}
