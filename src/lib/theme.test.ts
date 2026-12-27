import { beforeEach, describe, expect, it } from 'vitest';
import { THEMES, getTheme, setTheme } from './theme';

describe('themes', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });
  it('offers Dark, Light, Business Dark and Gold', () => {
    expect(THEMES.map((t) => t.label)).toEqual(['Dark', 'Light', 'Business Dark', 'Gold']);
  });
  it('applies and remembers the chosen theme', () => {
    for (const t of THEMES) {
      setTheme(t.id);
      expect(document.documentElement.getAttribute('data-theme')).toBe(t.id);
      expect(getTheme()).toBe(t.id);
    }
  });
  it('falls back to dark for unknown saved values', () => {
    localStorage.setItem('motech_theme', 'neon');
    expect(getTheme()).toBe('dark');
  });
});
