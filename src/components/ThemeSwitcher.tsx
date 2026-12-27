import { useEffect, useRef, useState } from 'react';
import { CheckIcon, PaletteIcon } from 'lucide-react';
import { THEMES, getTheme, setTheme, type ThemeId } from '../lib/theme';

/** Pick one of the four site themes. `inline` lays the options out in a row (used inside the mobile menu). */
export function ThemeSwitcher({ inline = false }: { inline?: boolean }) {
  const [current, setCurrent] = useState<ThemeId>(getTheme);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = (e: Event) => setCurrent((e as CustomEvent<ThemeId>).detail);
    window.addEventListener('motech-theme', on);
    return () => window.removeEventListener('motech-theme', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const options = (
    <div role="radiogroup" aria-label="Theme" className={inline ? 'grid grid-cols-2 gap-2' : 'flex flex-col gap-1'}>
      {THEMES.map((t) => {
        const on = t.id === current;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => {
              setTheme(t.id);
              setCurrent(t.id);
              setOpen(false);
            }}
            className={`flex min-h-[44px] items-center gap-3 rounded-xl border px-3 py-2 text-left text-[13px] font-medium transition-colors ${
            on ? 'border-electric/60 bg-electric/10 text-white' : 'border-white/12 text-silver hover:border-electric/40 hover:text-white'}`
            }>
            <span className="flex -space-x-1.5" aria-hidden="true">
              {t.swatch.map((c, i) =>
              <span key={i} className="h-4 w-4 rounded-full border border-black/25" style={{ background: c }} />
              )}
            </span>
            <span className="flex-1">{t.label}</span>
            {on && <CheckIcon size={15} className="text-electric" />}
          </button>);
      })}
    </div>);

  if (inline) return options;
  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Change theme"
        title="Theme"
        onClick={() => setOpen((v) => !v)}
        className="glass inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:border-electric/50 hover:text-electric">
        <PaletteIcon size={17} />
      </button>
      {open &&
      <div className="absolute right-0 top-12 z-[80] w-56 rounded-2xl border border-white/12 bg-navy-800 p-2 shadow-2xl">
          {options}
        </div>
      }
    </div>);
}
