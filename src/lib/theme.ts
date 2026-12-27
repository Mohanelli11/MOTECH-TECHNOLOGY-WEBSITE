export type ThemeId = 'dark' | 'light' | 'business' | 'gold';

export const THEMES: Array<{ id: ThemeId; label: string; bar: string; swatch: [string, string, string] }> = [
  { id: 'dark', label: 'Dark', bar: '#07111F', swatch: ['#07111F', '#00AEEF', '#59C414'] },
  { id: 'light', label: 'Light', bar: '#F4F7FB', swatch: ['#F4F7FB', '#0077B6', '#2F8508'] },
  { id: 'business', label: 'Business Dark', bar: '#0F1115', swatch: ['#0F1115', '#5B9BFF', '#34C3A0'] },
  { id: 'gold', label: 'Gold', bar: '#0A0805', swatch: ['#0A0805', '#D4AF37', '#C9822B'] }
];

export const THEME_KEY = 'motech_theme';
export const DEFAULT_THEME: ThemeId = 'dark';

export const isTheme = (v: unknown): v is ThemeId => THEMES.some((t) => t.id === v);

export function getTheme(): ThemeId {
  try {
    const v = localStorage.getItem(THEME_KEY);
    if (isTheme(v)) return v;
  } catch {
    /* storage can be blocked */
  }
  return DEFAULT_THEME;
}

/** Applies a theme to the page immediately and remembers it. */
export function setTheme(id: ThemeId): void {
  const t = THEMES.find((x) => x.id === id) ?? THEMES[0];
  document.documentElement.setAttribute('data-theme', t.id);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.bar);
  try {
    localStorage.setItem(THEME_KEY, t.id);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent('motech-theme', { detail: t.id }));
}
