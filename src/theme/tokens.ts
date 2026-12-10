export const radius = {
	sm: 10,
	md: 16,
	card: 20,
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
	/** Body copy. */
	family: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
	/** Headings, the name and the role line. */
	display: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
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
	tag: '0.78125rem',
	label: '0.8125rem',
	chip: '0.84375rem',
	sm: '0.875rem',
	control: '0.9375rem',
	card: '0.96875rem',
	base: '1rem',
	lg: '1.0625rem',
	h3: '1.1875rem',
	h3Large: '1.3125rem',
	role: 'clamp(1.1875rem, 2.4vw, 1.375rem)',
	h2: 'clamp(1.625rem, 3.4vw, 2rem)',
	display: 'clamp(2.75rem, 8vw, 4.5rem)',
} as const;

export const layout = {
	/** Rail + content together. */
	shellWidth: 1160,
	maxWidth: 860,
	gutter: 'clamp(1.125rem, 5vw, 2rem)',
	sectionGap: 'clamp(4rem, 9vw, 6rem)',
	edge: space[5],
	railWidth: 200,
	railGap: space[7],
	railBreakpoint: 960,
} as const;

export const transition: { fast: string; base: string } = {
	fast: '150ms ease',
	base: '220ms ease',
};

export const tokens = { radius, space, gap, font, fontSize, layout, transition } as const;

export type Tokens = typeof tokens;
