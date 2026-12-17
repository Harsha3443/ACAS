import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LEGAL_DOCUMENTS, LegalDocumentKey } from '../data/legalContent';
import { smoothScrollTo } from '../hooks/useLenisScroll';

interface LegalPageProps {
  doc: LegalDocumentKey;
}

const OTHER_LINKS: { key: LegalDocumentKey; to: string; label: string }[] = [
  { key: 'privacy', to: '/privacy-policy', label: 'Privacy Policy' },
  { key: 'terms', to: '/terms-and-conditions', label: 'Terms & Conditions' },
  { key: 'cookies', to: '/cookie-policy', label: 'Cookie Policy' },
];

export function LegalPage({ doc }: LegalPageProps) {
  const document_ = LEGAL_DOCUMENTS[doc];

  useEffect(() => {
    const prev = document.title;
    document.title = `${document_.title} | ACAS Green Energy Technology`;
    return () => {
      document.title = prev;
    };
  }, [document_.title]);

  const jumpTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) smoothScrollTo(target, -100);
  };

  return (
    <article className="bg-ivory text-charcoal pt-32 pb-24 lg:pt-44 lg:pb-32">
      <div className="shell">
        <header className="max-w-4xl">
          <h1 className="font-serif text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.03em]">
            {document_.title}
          </h1>
          <p className="mt-6 text-sm text-charcoal/60">Last updated {document_.lastUpdated}</p>
          <p className="mt-8 max-w-2xl font-serif text-[clamp(1.25rem,1.7vw,1.625rem)] leading-snug text-charcoal/85">
            {document_.intro}
          </p>
        </header>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Contents */}
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="text-sm font-semibold">On this page</p>
              <ol className="mt-4 space-y-0.5 text-sm text-charcoal/65 lg:space-y-2.5">
                {document_.sections.map((section, i) => (
                  <li key={section.id} className="flex gap-3">
                    <span className="w-5 shrink-0 tabular-nums text-charcoal/40">{i + 1}.</span>
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => jumpTo(e, section.id)}
                      className="inline-block py-1.5 hover:text-charcoal transition-colors lg:py-0"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>

              <p className="mt-10 text-sm font-semibold">Related</p>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal/65">
                {OTHER_LINKS.filter((l) => l.key !== doc).map((l) => (
                  <li key={l.key}>
                    <Link to={l.to} className="link-line hover:text-charcoal">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Body */}
          <div className="legal-prose lg:col-span-8 lg:col-start-5">
            {document_.sections.map((section, i) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2>
                  <span className="mr-3 tabular-nums text-charcoal/35">{i + 1}.</span>
                  {section.title}
                </h2>
                {section.body}
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
