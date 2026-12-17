import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface MultiSelectOption {
  value: string;
  /** Optional secondary text shown on the right, e.g. a price. */
  hint?: string;
}

export interface MultiSelectGroup {
  label: string;
  options: MultiSelectOption[];
}

interface MultiSelectDropdownProps {
  id: string;
  label: string;
  groups: MultiSelectGroup[];
  value: string[];
  onChange: (next: string[]) => void;
  onBlur?: () => void;
  placeholder?: string;
  tone?: 'light' | 'dark';
  invalid?: boolean;
  describedBy?: string;
}

/** Room needed below the trigger before the panel opens upwards instead. */
const PANEL_SPACE = 380;

/**
 * Dropdown field that opens a grouped checkbox list. Styled like the other underline fields.
 * Keyboard: Enter / Space / ArrowDown opens; ArrowUp/ArrowDown/Home/End move between options;
 * Space toggles; Escape closes; tabbing out of the control closes it.
 */
export function MultiSelectDropdown({
  id,
  label,
  groups,
  value,
  onChange,
  onBlur,
  placeholder = 'Select one or more services',
  tone = 'light',
  invalid = false,
  describedBy,
}: MultiSelectDropdownProps) {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  /** True while a mouse/touch press inside the control is in progress (focus may briefly leave). */
  const pressingInside = useRef(false);
  const panelId = useId();
  const labelId = `${id}-label`;
  const countId = `${id}-count`;
  const dark = tone === 'dark';

  const allValues = groups.flatMap((g) => g.options.map((o) => o.value));
  // Only show values that exist in the list, in list order
  const ordered = allValues.filter((v) => value.includes(v));

  const checkboxes = () =>
    Array.from(panelRef.current?.querySelectorAll<HTMLInputElement>('input[type="checkbox"]') ?? []);

  // Close on outside press
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        onBlur?.();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open, onBlur]);

  const doOpen = (focusFirst: boolean) => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const below = window.innerHeight - rect.bottom;
      setOpenUp(below < PANEL_SPACE && rect.top > below);
    }
    setOpen(true);
    if (focusFirst) {
      requestAnimationFrame(() => {
        const boxes = checkboxes();
        (boxes.find((b) => b.checked) ?? boxes[0])?.focus();
      });
    }
  };

  const close = (returnFocus = true) => {
    setOpen(false);
    onBlur?.();
    if (returnFocus) triggerRef.current?.focus();
  };

  const toggle = (option: string) => {
    onChange(value.includes(option) ? value.filter((v) => v !== option) : [...value, option]);
  };

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    const boxes = checkboxes();
    const index = boxes.indexOf(document.activeElement as HTMLInputElement);
    let next = -1;
    if (e.key === 'ArrowDown') next = Math.min(boxes.length - 1, index + 1);
    else if (e.key === 'ArrowUp') next = index <= 0 ? -2 : index - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = boxes.length - 1;
    else return;
    e.preventDefault();
    if (next === -2) triggerRef.current?.focus();
    else boxes[next]?.focus();
  };

  const summary =
    ordered.length === 0
      ? placeholder
      : ordered.length <= 2
        ? ordered.join(', ')
        : `${ordered.slice(0, 2).join(', ')} +${ordered.length - 2} more`;

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerDown={() => {
        pressingInside.current = true;
        window.setTimeout(() => {
          pressingInside.current = false;
        }, 0);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation();
          close();
        }
      }}
      onBlur={(e) => {
        if (pressingInside.current) return;
        // Close when focus leaves the whole control (e.g. tabbing past the last option)
        if (open && rootRef.current && !rootRef.current.contains(e.relatedTarget as Node | null)) {
          close(false);
        }
      }}
    >
      <span id={labelId} className={`field-label ${dark ? 'text-ivory/60' : 'text-charcoal/65'}`}>
        {label}
      </span>

      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-labelledby={`${labelId} ${id} ${countId}`}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        title={ordered.length > 2 ? ordered.join('\n') : undefined}
        onClick={() => (open ? close(false) : doOpen(false))}
        onKeyDown={(e) => {
          if (!open && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            doOpen(true);
          } else if (open && e.key === 'ArrowDown') {
            e.preventDefault();
            checkboxes()[0]?.focus();
          }
        }}
        className="field flex items-center justify-between gap-4 text-left"
      >
        <span className={`truncate ${ordered.length === 0 ? (dark ? 'text-ivory/40' : 'text-charcoal/40') : ''}`}>
          {summary}
        </span>
        <span className="flex shrink-0 items-center gap-3">
          <span id={countId} className="sr-only">
            {ordered.length === 0 ? 'None selected' : `${ordered.length} selected`}
          </span>
          {ordered.length > 0 && (
            <span
              aria-hidden="true"
              className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[0.6875rem] font-semibold tabular-nums ${
                dark ? 'bg-ivory text-charcoal' : 'bg-charcoal text-ivory'
              }`}
            >
              {ordered.length}
            </span>
          )}
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      <div
        ref={panelRef}
        id={panelId}
        role="group"
        aria-labelledby={labelId}
        hidden={!open}
        data-lenis-prevent
        onKeyDown={onPanelKeyDown}
        className={`absolute inset-x-0 z-30 overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] ${
          openUp ? 'bottom-full mb-2' : 'top-full mt-2'
        } ${dark ? 'bg-[#222826] text-ivory ring-1 ring-ivory/10' : 'bg-ivory text-charcoal ring-1 ring-charcoal/10'}`}
      >
        <div className="max-h-[min(19rem,50svh)] overflow-y-auto overscroll-contain py-2">
          {groups.map((group) => {
            const groupId = `${id}-${group.label.replace(/\W+/g, '-').toLowerCase()}`;
            return (
              <div key={group.label} role="group" aria-labelledby={groupId} className="py-1">
                <p
                  id={groupId}
                  className={`px-4 pb-1.5 pt-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] ${
                    dark ? 'text-ivory/45' : 'text-charcoal/45'
                  }`}
                >
                  {group.label}
                </p>
                <ul>
                  {group.options.map((option) => {
                    const checked = value.includes(option.value);
                    return (
                      <li key={option.value}>
                        <label
                          className={`flex cursor-pointer items-center gap-3.5 px-4 py-2.5 text-sm transition-colors duration-200 ${
                            dark
                              ? 'hover:bg-ivory/[0.06] has-[:focus-visible]:bg-ivory/[0.1]'
                              : 'hover:bg-charcoal/[0.04] has-[:focus-visible]:bg-charcoal/[0.07]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            value={option.value}
                            checked={checked}
                            onChange={() => toggle(option.value)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border transition-colors duration-200 ${
                              checked
                                ? dark
                                  ? 'border-ivory bg-ivory text-charcoal'
                                  : 'border-charcoal bg-charcoal text-ivory'
                                : dark
                                  ? 'border-ivory/35'
                                  : 'border-charcoal/30'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                          </span>
                          <span className={`flex-1 ${checked ? '' : dark ? 'text-ivory/80' : 'text-charcoal/80'}`}>
                            {option.value}
                          </span>
                          {option.hint && (
                            <span
                              className={`shrink-0 text-xs tabular-nums ${dark ? 'text-ivory/45' : 'text-charcoal/45'}`}
                            >
                              {option.hint}
                            </span>
                          )}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        <div
          className={`flex items-center justify-between px-4 py-3 text-sm ${
            dark ? 'bg-ivory/[0.04]' : 'bg-charcoal/[0.03]'
          }`}
        >
          <button
            type="button"
            onClick={() => onChange([])}
            disabled={value.length === 0}
            className={`link-line disabled:opacity-40 ${dark ? 'text-ivory/70' : 'text-charcoal/70'}`}
          >
            Clear
          </button>
          <button type="button" onClick={() => close()} className="link-line font-semibold">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
