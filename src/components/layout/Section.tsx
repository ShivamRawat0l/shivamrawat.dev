import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';

type SectionProps = PropsWithChildren<{
	id: string;
	title: string;
	subtitle?: string;
}>;

const createStyles = (theme: Theme) =>
	Object.freeze({
		root: {
			paddingTop: theme.layout.sectionGap,
			scrollMarginTop: theme.gap.header,
		} satisfies CSSProperties,
		header: {
			display: 'grid',
			justifyItems: 'start',
			gap: theme.gap.tight,
			marginBottom: theme.gap.header,
		} satisfies CSSProperties,
		title: {
			margin: 0,
			fontSize: theme.fontSize.h2,
			fontWeight: theme.font.weight.bold,
			letterSpacing: '-0.02em',
			lineHeight: 1.2,
			color: theme.color.text,
		} satisfies CSSProperties,
		subtitle: {
			margin: 0,
			maxWidth: '46rem',
			color: theme.color.textMuted,
			fontSize: theme.fontSize.sm,
			lineHeight: 1.65,
		} satisfies CSSProperties,
	});

export function Section({ id, title, subtitle, children }: SectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<section id={id} style={styles.root}>
			<header style={styles.header}>
				<h2 style={styles.title}>{title}</h2>
				{subtitle ? <p style={styles.subtitle}>{subtitle}</p> : null}
			</header>
			{children}
		</section>
	);
}
