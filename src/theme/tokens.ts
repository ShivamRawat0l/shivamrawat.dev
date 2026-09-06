export const radius = {
	md: 16,
	lg: 24,
	full: 999,
} as const;

export const space = {
	1: 4,
	2: 8,
	3: 12,
	4: 16,
	5: 24,
	6: 32,
	7: 48,
} as const;

export const gap = {
	icon: 6,
	inline: space[2],
	tight: space[3],
	content: space[4],
	stack: space[5],
	header: space[6],
	block: space[7],
} as const;

export const font = {
	family: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
	thin: 100,
	extralight: 200,
	light: 300,
	regular: 400,
	medium: 500,
	semibold: 600,
	bold: 700,
	extrabold: 800,
	black: 900,
} as const;

export const fontSize = {
	xs: '0.75rem',
	sm: '0.875rem',
	base: '1rem',
	lg: '1.0625rem',
	h3: '1.0625rem',
	h3Large: '1.375rem',
	h2: 'clamp(1.5rem, 3vw, 1.875rem)',
	display: 'clamp(3.25rem, 10.5vw, 6rem)',
} as const;

export const layout = {
	maxWidth: 1000,
	gutter: 'clamp(1.125rem, 5vw, 2rem)',
	sectionGap: 'clamp(4.5rem, 11vw, 7.5rem)',
	edge: space[5],
	railWidth: 208,
	railBreakpoint: 960,
} as const;

export const transition: { fast: string; base: string } = {
	fast: '150ms ease',
	base: '220ms ease',
};

export const tokens = { radius, space, gap, font, fontSize, layout, transition } as const;

export type Tokens = typeof tokens;
