export type Palette = {
	background: string;
	surface: string;
	subtleBackground: string;
	surfaceHover: string;
	controlBackground: string;
	navActive: string;

	text: string;
	textBody: string;
	controlText: string;
	secondaryText: string;
	textMuted: string;
	textFaint: string;

	border: string;
	controlBorder: string;
	borderHover: string;
	divider: string;
	timelineRing: string;

	accent: string;
	accentStrong: string;
	accentFill: string;
	accentFillHover: string;
	availabilityDotGlow: string;
	greenTintedBackground: string;
	greenTintedBorder: string;
	onAccent: string;

	link: string;
	linkHover: string;

	shadowSm: string;
	shadow: string;
	overlay: string;
};

const BRAND = '#9acd32';

const lightPalette: Palette = {
	background: '#fdfefb',
	surface: '#ffffff',
	subtleBackground: '#f4f7ee',
	surfaceHover: '#f7faf2',
	controlBackground: '#ffffff',
	navActive: '#eef3e5',

	text: '#141812',
	textBody: '#353c32',
	controlText: '#262c23',
	secondaryText: '#4a5246',
	textMuted: '#5a6356',
	textFaint: '#6a7262',

	border: '#e5eadb',
	controlBorder: '#d4ddc5',
	borderHover: '#c3cfb0',
	divider: '#e8edde',
	timelineRing: '#b8c3a8',

	accent: '#4f7307',
	accentStrong: '#3e5a08',
	accentFill: BRAND,
	accentFillHover: '#8abc28',
	availabilityDotGlow: 'rgba(154, 205, 50, 0.25)',
	greenTintedBackground: '#f4f9e8',
	greenTintedBorder: '#cfe3a3',
	onAccent: '#12200a',

	link: '#4f7307',
	linkHover: '#3e5a08',

	shadowSm: '0 1px 2px rgba(21, 26, 19, 0.04)',
	shadow: '0 10px 30px -14px rgba(21, 26, 19, 0.18)',
	overlay: 'rgba(253, 254, 251, 0.85)',
};

const darkPalette: Palette = {
	background: '#101310',
	surface: '#161a15',
	subtleBackground: '#1b2019',
	surfaceHover: '#1c211b',
	controlBackground: '#151914',
	navActive: '#1a1f19',

	text: '#eef2e9',
	textBody: '#c3cabd',
	controlText: '#dde3d7',
	secondaryText: '#b4bcae',
	textMuted: '#8e978a',
	textFaint: '#7c8578',

	border: '#262b24',
	controlBorder: '#2e352b',
	borderHover: '#3a4236',
	divider: '#232821',
	timelineRing: '#4a5345',

	accent: BRAND,
	accentStrong: '#b4e356',
	accentFill: BRAND,
	accentFillHover: '#b4e356',
	availabilityDotGlow: 'rgba(154, 205, 50, 0.15)',
	greenTintedBackground: '#182013',
	greenTintedBorder: '#3a4a22',
	onAccent: '#12200a',

	link: '#b5dc5e',
	linkHover: '#cfea8f',

	shadowSm: '0 1px 2px rgba(0, 0, 0, 0.4)',
	shadow: '0 12px 32px -16px rgba(0, 0, 0, 0.7)',
	overlay: 'rgba(16, 19, 16, 0.85)',
};

export const palettes = { light: lightPalette, dark: darkPalette };
