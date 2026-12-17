import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import {
  ConsentRecord,
  OPEN_COOKIE_SETTINGS_EVENT,
  getConsent,
  saveConsent,
} from '../../lib/consent';

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORIES = [
  {
    key: 'necessary',
    title: 'Strictly necessary',
    description:
      'Required for the website to work and to remember your cookie choices. These cannot be switched off.',
    locked: true,
  },
  {
    key: 'analytics',
    title: 'Analytics',
    description:
      'Help us understand how visitors use the website so we can improve it. We do not currently use analytics cookies; if we introduce them, they will only be set with your consent.',
    locked: false,
  },
  {
    key: 'marketing',
    title: 'Marketing',
    description:
      'Used to measure and personalise advertising. We do not currently use marketing cookies; if we introduce them, they will only be set with your consent.',
    locked: false,
  },
] as const;

function Toggle({
  checked,
  onChange,
  disabled,
  labelledBy,
}: {
  checked: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
  labelledBy: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal disabled:cursor-not-allowed ${
        checked ? 'bg-charcoal' : 'bg-charcoal/20'
      } ${disabled ? 'opacity-60' : ''}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-[18px] w-[18px] rounded-full bg-ivory shadow transition-transform duration-300 ${
          checked ? 'translate-x-[23px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
  );
}

export function CookieBanner() {
  const [consent, setConsent] = useState<ConsentRecord | null>(() => getConsent());
  const [bannerOpen, setBannerOpen] = useState(() => getConsent() === null);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [draft, setDraft] = useState({ analytics: false, marketing: false });
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openPrefs = () => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const current = getConsent();
    setDraft({ analytics: current?.analytics ?? false, marketing: current?.marketing ?? false });
    setPrefsOpen(true);
  };

  // Footer "Cookie settings" link
  useEffect(() => {
    const handler = () => openPrefs();
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handler);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handler);
  }, []);

  // Dialog: lock scroll, focus, Escape, simple focus trap
  useEffect(() => {
    if (!prefsOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const dialog = dialogRef.current;
    requestAnimationFrame(() => dialog?.querySelector<HTMLElement>('[data-autofocus]')?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPrefsOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled])'),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      returnFocusRef.current?.focus?.();
    };
  }, [prefsOpen]);

  const commit = (choice: { analytics: boolean; marketing: boolean }) => {
    setConsent(saveConsent(choice));
    setBannerOpen(false);
    setPrefsOpen(false);
  };

  return (
    <>
      {/* ── Banner ───────────────────────────────────────── */}
      <AnimatePresence>
        {bannerOpen && !prefsOpen && (
          <motion.section
            role="region"
            aria-label="Cookie consent"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: consent ? 0 : 0.8 } }}
            exit={{ opacity: 0, y: 24, transition: { duration: 0.35, ease: EASE } }}
            className="fixed inset-x-3 bottom-3 z-[55] sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-[33rem]"
          >
            <div className="bg-charcoal p-6 text-ivory shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-ivory/10 sm:p-7">
              <h2 className="font-serif text-2xl leading-tight">We value your privacy</h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                We use cookies and similar technologies that are necessary for this website to work.
                With your permission, we may also use optional cookies to understand how the site is used.
                Read our{' '}
                <Link to="/cookie-policy" className="underline underline-offset-2 hover:text-ivory">
                  Cookie Policy
                </Link>{' '}
                for details.
              </p>
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button type="button" onClick={() => commit({ analytics: true, marketing: true })} className="btn btn-sm btn-ivory justify-center">
                  Accept all
                </button>
                <button
                  type="button"
                  onClick={() => commit({ analytics: false, marketing: false })}
                  className="btn btn-sm btn-outline-light justify-center"
                >
                  Reject non-essential
                </button>
                <button
                  type="button"
                  onClick={openPrefs}
                  className="link-line mx-auto mt-1 whitespace-nowrap text-sm font-medium text-ivory/80 hover:text-ivory sm:mx-0 sm:ml-2 sm:mt-0"
                >
                  Manage preferences
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Preferences dialog ───────────────────────────── */}
      <AnimatePresence>
        {prefsOpen && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
              onClick={() => setPrefsOpen(false)}
            />
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-prefs-title"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 32 }}
              transition={{ duration: 0.5, ease: EASE }}
              data-lenis-prevent
              className="relative max-h-[90svh] w-full overflow-y-auto bg-ivory text-charcoal shadow-2xl sm:max-w-xl"
            >
              <div className="flex items-start justify-between gap-6 p-6 sm:p-8">
                <div>
                  <h2 id="cookie-prefs-title" className="font-serif text-3xl leading-tight">
                    Cookie preferences
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                    Choose which optional cookies you allow. You can change these at any time from
                    “Cookie settings” in the footer. See our{' '}
                    <Link to="/cookie-policy" onClick={() => setPrefsOpen(false)} className="underline underline-offset-2">
                      Cookie Policy
                    </Link>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  data-autofocus
                  onClick={() => setPrefsOpen(false)}
                  aria-label="Close cookie preferences"
                  className="-mr-2 -mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-charcoal/5"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="space-y-6 px-6 sm:px-8">
                {CATEGORIES.map((cat) => {
                  const titleId = `cookie-cat-${cat.key}`;
                  const checked = cat.locked ? true : draft[cat.key as 'analytics' | 'marketing'];
                  return (
                    <li key={cat.key} className="flex items-start justify-between gap-6">
                      <div>
                        <h3 id={titleId} className="font-sans text-sm font-semibold tracking-normal">
                          {cat.title}
                          {cat.locked && <span className="ml-2 font-normal text-charcoal/50">Always on</span>}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">{cat.description}</p>
                      </div>
                      <Toggle
                        checked={checked}
                        disabled={cat.locked}
                        labelledBy={titleId}
                        onChange={(v) => setDraft((d) => ({ ...d, [cat.key]: v }))}
                      />
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 flex flex-col-reverse gap-2.5 bg-charcoal/[0.04] p-6 sm:flex-row sm:items-center sm:justify-end sm:px-8">
                <button
                  type="button"
                  onClick={() => commit({ analytics: false, marketing: false })}
                  className="btn btn-sm btn-outline-dark justify-center"
                >
                  Reject non-essential
                </button>
                <button type="button" onClick={() => commit(draft)} className="btn btn-sm btn-dark justify-center">
                  Save preferences
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
