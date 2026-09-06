import { useMemo } from 'react';
import type { PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type SectionProps = PropsWithChildren<{
	id: string;
	title: string;
	subtitle?: string;
}>;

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

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			paddingTop: theme.layout.sectionGap,
			scrollMarginTop: theme.gap.header,
		},
		header: {
			display: 'grid',
			justifyItems: 'start',
			gap: theme.gap.tight,
			marginBottom: theme.gap.header,
		},
		title: {
			margin: 0,
			fontSize: theme.fontSize.h2,
			fontWeight: theme.font.bold,
			lineHeight: 1.15,
			color: theme.color.text,
		},
		subtitle: {
			margin: 0,
			maxWidth: '46rem',
			color: theme.color.textMuted,
			fontSize: theme.fontSize.sm,
		},
	});
