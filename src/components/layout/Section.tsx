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
		<section id={id} aria-labelledby={`${id}-title`} style={styles.root}>
			<header>
				<h2 id={`${id}-title`} style={styles.title}>
					{title}
				</h2>
				{subtitle ? <p style={styles.subtitle}>{subtitle}</p> : null}
			</header>
			{children}
		</section>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			display: 'flex',
			flexDirection: 'column',
			gap: 28,
			paddingTop: theme.layout.sectionGap,
			scrollMarginTop: theme.gap.header,
		},
		title: {
			margin: 0,
			fontFamily: theme.font.headingFamily,
			fontSize: theme.fontSize.h2,
			fontWeight: theme.font.semibold,
			letterSpacing: '-0.01em',
			lineHeight: 1.2,
			color: theme.color.text,
		},
		subtitle: {
			margin: '6px 0 0',
			color: theme.color.textMuted,
		},
	});
