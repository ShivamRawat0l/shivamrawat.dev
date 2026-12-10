import { useMemo } from 'react';
import { profile } from '../../data/portfolio';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

export function SiteFooter() {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<footer style={styles.root}>
			<p style={styles.line}>
				© {new Date().getFullYear()} {profile.name}
			</p>
			<p style={styles.line}>Built with React, TypeScript and Motion.</p>
		</footer>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			maxWidth: theme.layout.railAndContentWidth,
			boxSizing: 'border-box',
			margin: `${theme.layout.sectionGap} auto 0`,
			padding: `28px ${theme.layout.gutter} 48px`,
			borderTop: `1px solid ${theme.color.divider}`,
			display: 'flex',
			flexWrap: 'wrap',
			justifyContent: 'space-between',
			gap: theme.space[2],
			color: theme.color.textFaint,
			fontSize: theme.fontSize.label,
		},
		line: {
			margin: 0,
		},
	});
