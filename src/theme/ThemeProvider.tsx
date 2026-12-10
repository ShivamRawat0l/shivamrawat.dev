import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { FONT_FACES, fontSource } from './fontFaces';
import { palettes } from './palettes';
import type { Palette } from './palettes';
import { tokens } from './tokens';
import type { Tokens } from './tokens';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ThemeName = 'light' | 'dark';

// Renamed from 'theme': the old light/dark toggle saved a choice there, which kept
// earlier visitors pinned to it. A new key puts everyone back on the system theme.
const STORAGE_KEY = 'theme-preference';
const DARK_QUERY = '(prefers-color-scheme: dark)';
const ORDER: ThemePreference[] = ['system', 'light', 'dark'];

export type Theme = Tokens & {
	name: ThemeName;
	color: Palette;
};

type ThemeContextValue = {
	theme: Theme;
	preference: ThemePreference;
	cycle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readPreference(): ThemePreference {
	try {
		localStorage.removeItem('theme');
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === 'light' || saved === 'dark') return saved;
	} catch {
		return 'system';
	}
	return 'system';
}

function readSystem(): ThemeName {
	if (typeof window === 'undefined' || !window.matchMedia) return 'light';
	return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

function persist(next: ThemePreference) {
	try {
		if (next === 'system') localStorage.removeItem(STORAGE_KEY);
		else localStorage.setItem(STORAGE_KEY, next);
	} catch {
		return;
	}
}

function useLoadFonts() {
	useEffect(() => {
		if (!('fonts' in document)) return;

		const faces = FONT_FACES.map(({ family, weight, file }) => {
			const face = new FontFace(family, fontSource(file), { weight, style: 'normal', display: 'swap' });
			document.fonts.add(face);
			return face;
		});

		return () => faces.forEach((face) => document.fonts.delete(face));
	}, []);
}

function useDocumentTheme(theme: Theme) {
	useEffect(() => {
		const root = document.documentElement;
		const { body } = document;

		root.dataset.theme = theme.name;
		root.style.colorScheme = theme.name;
		root.style.background = theme.color.bg;

		body.style.margin = '0';
		body.style.background = theme.color.bg;
		body.style.color = theme.color.textBody;
		body.style.fontFamily = theme.font.family;
		body.style.fontSize = theme.fontSize.base;
		body.style.lineHeight = '1.7';
		body.style.overflowX = 'clip';
		body.style.setProperty('-webkit-font-smoothing', 'antialiased');
		body.style.setProperty('-moz-osx-font-smoothing', 'grayscale');

		const meta = document.querySelector('meta[name="theme-color"]:not([media])');
		if (meta) meta.setAttribute('content', theme.color.bg);
	}, [theme]);
}

function usePseudoElementStyles(theme: Theme) {
	useEffect(() => {
		const style = document.createElement('style');
		style.textContent = [
			`::selection{background:${theme.color.accentFill};color:${theme.color.onAccent}}`,
			`html{scrollbar-color:${theme.color.accentFill} ${theme.color.surface2}}`,
			`::-webkit-scrollbar{width:12px;height:12px}`,
			`::-webkit-scrollbar-track{background:${theme.color.surface2};border-radius:0}`,
			`::-webkit-scrollbar-thumb{background:${theme.color.accentFill};border-radius:0;border:0}`,
			`::-webkit-scrollbar-thumb:hover{background:${theme.color.accentFillHover}}`,
			`::-webkit-scrollbar-corner{background:${theme.color.surface2}}`,
		].join('');
		document.head.append(style);
		return () => style.remove();
	}, [theme]);
}

export function ThemeProvider({ children }: PropsWithChildren) {
	const [preference, setPreference] = useState<ThemePreference>(readPreference);
	const [system, setSystem] = useState<ThemeName>(readSystem);
	const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

	useEffect(() => {
		if (!window.matchMedia) return;
		const query = window.matchMedia(DARK_QUERY);
		const onChange = (event: MediaQueryListEvent) => setSystem(event.matches ? 'dark' : 'light');
		setSystem(query.matches ? 'dark' : 'light');
		query.addEventListener('change', onChange);
		return () => query.removeEventListener('change', onChange);
	}, []);

	const name: ThemeName = preference === 'system' ? system : preference;

	const theme = useMemo<Theme>(
		() => ({
			...tokens,
			name,
			color: palettes[name],
			transition: reduceMotion ? { fast: '0ms', base: '0ms' } : tokens.transition,
		}),
		[name, reduceMotion],
	);

	useLoadFonts();
	useDocumentTheme(theme);
	usePseudoElementStyles(theme);

	const cycle = useCallback(() => {
		setPreference((previous) => {
			const next = ORDER[(ORDER.indexOf(previous) + 1) % ORDER.length];
			persist(next);
			return next;
		});
	}, []);

	const value = useMemo<ThemeContextValue>(() => ({ theme, preference, cycle }), [theme, preference, cycle]);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext() {
	const value = useContext(ThemeContext);
	if (!value) throw new Error('useThemeContext must be used inside <ThemeProvider>');
	return value;
}

export function useTheme(): Theme {
	return useThemeContext().theme;
}
