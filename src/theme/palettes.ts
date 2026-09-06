export type Palette = {
	bg: string;
	surface: string;
	surface2: string;
	surfaceHover: string;
	text: string;
	textMuted: string;
	textFaint: string;
	border: string;
	borderStrong: string;
	accent: string;
	accentStrong: string;
	accentFill: string;
	accentFillHover: string;
	onAccent: string;
	shadowSm: string;
	shadow: string;
	overlay: string;
};

const BRAND = '#9acd32';

const lightPalette: Palette = {
	bg: '#fdfefb',
	surface: '#ffffff',
	surface2: '#f7faf2',
	surfaceHover: '#fafcf6',

	text: '#141812',
	textMuted: '#5a6356',
	textFaint: '#6a7262',

	border: '#e8edde',
	borderStrong: '#d4ddc5',

	accent: '#4f7307',
	accentStrong: '#3e5a08',
	accentFill: BRAND,
	accentFillHover: '#8abc28',
	onAccent: '#12200a',

	shadowSm: '0 1px 2px rgba(21, 26, 19, 0.04)',
	shadow: '0 10px 30px -14px rgba(21, 26, 19, 0.18)',
	overlay: 'rgba(253, 254, 251, 0.85)',
};

const darkPalette: Palette = {
	bg: '#101310',
	surface: '#181c17',
	surface2: '#1f241d',
	surfaceHover: '#222720',

	text: '#eef2e9',
	textMuted: '#a0a89b',
	textFaint: '#7d8476',

	border: '#272c25',
	borderStrong: '#3a4136',

	accent: BRAND,
	accentStrong: '#b4e356',
	accentFill: BRAND,
	accentFillHover: '#b4e356',
	onAccent: '#12200a',

	shadowSm: '0 1px 2px rgba(0, 0, 0, 0.4)',
	shadow: '0 12px 32px -16px rgba(0, 0, 0, 0.7)',
	overlay: 'rgba(16, 19, 16, 0.85)',
};

export const palettes = { light: lightPalette, dark: darkPalette };
