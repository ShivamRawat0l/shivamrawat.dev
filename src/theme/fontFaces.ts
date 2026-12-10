export type FontFaceSpec = { family: string; weight: string; file: string };

export const FONT_FACES: FontFaceSpec[] = [
	// Inter ships as one variable file (Latin subset) covering every weight the body text uses.
	{ family: 'Inter', weight: '100 900', file: 'Inter-latin.woff2' },
	{ family: 'Poppins', weight: '100', file: 'Poppins-Thin.woff2' },
	{ family: 'Poppins', weight: '200', file: 'Poppins-ExtraLight.woff2' },
	{ family: 'Poppins', weight: '300', file: 'Poppins-Light.woff2' },
	{ family: 'Poppins', weight: '400', file: 'Poppins-Regular.woff2' },
	{ family: 'Poppins', weight: '500', file: 'Poppins-Medium.woff2' },
	{ family: 'Poppins', weight: '600', file: 'Poppins-SemiBold.woff2' },
	{ family: 'Poppins', weight: '700', file: 'Poppins-Bold.woff2' },
	{ family: 'Poppins', weight: '800', file: 'Poppins-ExtraBold.woff2' },
	{ family: 'Poppins', weight: '900', file: 'Poppins-Black.woff2' },
];

export function fontSource(file: string) {
	return `url('/fonts/${file}') format('woff2')`;
}
