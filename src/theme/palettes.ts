export type Palette = {
	bg: string;
	/** Cards. */
	surface: string;
	/** Small chips and tags inside cards. */
	surface2: string;
	surfaceHover: string;
	/** Pills, outline buttons and icon buttons. */
	control: string;
	/** Selected / hovered nav item. */
	navActive: string;

	/** Headings and emphasised text. */
	text: string;
	/** Paragraph text. */
	textBody: string;
	/** Text on outline buttons and chips. */
	textControl: string;
	/** Bullet points and secondary lines. */
	textSoft: string;
	textMuted: string;
	textFaint: string;

	border: string;
	/** Borders on buttons and icon buttons. */
	borderStrong: string;
	/** Card / chip border on hover. */
	borderHover: string;
	/** Hairlines and the experience timeline. */
	divider: string;
	/** Ring of the hollow timeline markers. */
	marker: string;

	accent: string;
	accentStrong: string;
	accentFill: string;
	accentFillHover: string;
	/** Soft glow around the availability dot. */
	accentGlow: string;
	/** Tinted contact card. */
	accentSurface: string;
	accentBorder: string;
	onAccent: string;

	link: string;
	linkHover: string;

	shadowSm: string;
	shadow: string;
	overlay: string;
};

const BRAND = '#9acd32';

const lightPalette: Palette = {
	bg: '#fdfefb',
	surface: '#ffffff',
	surface2: '#f4f7ee',
	surfaceHover: '#f7faf2',
	control: '#ffffff',
	navActive: '#eef3e5',

	text: '#141812',
	textBody: '#353c32',
	textControl: '#262c23',
	textSoft: '#4a5246',
	textMuted: '#5a6356',
	textFaint: '#6a7262',

	border: '#e5eadb',
	borderStrong: '#d4ddc5',
	borderHover: '#c3cfb0',
	divider: '#e8edde',
	marker: '#b8c3a8',

	accent: '#4f7307',
	accentStrong: '#3e5a08',
	accentFill: BRAND,
	accentFillHover: '#8abc28',
	accentGlow: 'rgba(154, 205, 50, 0.25)',
	accentSurface: '#f4f9e8',
	accentBorder: '#cfe3a3',
	onAccent: '#12200a',

	link: '#4f7307',
	linkHover: '#3e5a08',

	shadowSm: '0 1px 2px rgba(21, 26, 19, 0.04)',
	shadow: '0 10px 30px -14px rgba(21, 26, 19, 0.18)',
	overlay: 'rgba(253, 254, 251, 0.85)',
};

const darkPalette: Palette = {
	bg: '#101310',
	surface: '#161a15',
	surface2: '#1b2019',
	surfaceHover: '#1c211b',
	control: '#151914',
	navActive: '#1a1f19',

	text: '#eef2e9',
	textBody: '#c3cabd',
	textControl: '#dde3d7',
	textSoft: '#b4bcae',
	textMuted: '#8e978a',
	textFaint: '#7c8578',

	border: '#262b24',
	borderStrong: '#2e352b',
	borderHover: '#3a4236',
	divider: '#232821',
	marker: '#4a5345',

	accent: BRAND,
	accentStrong: '#b4e356',
	accentFill: BRAND,
	accentFillHover: '#b4e356',
	accentGlow: 'rgba(154, 205, 50, 0.15)',
	accentSurface: '#182013',
	accentBorder: '#3a4a22',
	onAccent: '#12200a',

	link: '#b5dc5e',
	linkHover: '#cfea8f',

	shadowSm: '0 1px 2px rgba(0, 0, 0, 0.4)',
	shadow: '0 12px 32px -16px rgba(0, 0, 0, 0.7)',
	overlay: 'rgba(16, 19, 16, 0.85)',
};

export const palettes = { light: lightPalette, dark: darkPalette };
