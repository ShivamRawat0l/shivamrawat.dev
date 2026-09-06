export type FontFaceSpec = { weight: string; file: string };

export const FONT_FAMILY = 'Poppins';

export const FONT_FACES: FontFaceSpec[] = [
	{ weight: '100', file: 'Poppins-Thin.woff2' },
	{ weight: '200', file: 'Poppins-ExtraLight.woff2' },
	{ weight: '300', file: 'Poppins-Light.woff2' },
	{ weight: '400', file: 'Poppins-Regular.woff2' },
	{ weight: '500', file: 'Poppins-Medium.woff2' },
	{ weight: '600', file: 'Poppins-SemiBold.woff2' },
	{ weight: '700', file: 'Poppins-Bold.woff2' },
	{ weight: '800', file: 'Poppins-ExtraBold.woff2' },
	{ weight: '900', file: 'Poppins-Black.woff2' },
];

export function fontSource(file: string) {
	return `url('/fonts/${file}') format('woff2')`;
}
