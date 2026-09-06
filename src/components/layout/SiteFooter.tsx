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
			<span>
				© {new Date().getFullYear()} {profile.name}
			</span>
			<span>Built with React, TypeScript and Motion.</span>
		</footer>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			marginTop: theme.layout.sectionGap,
			paddingBottom: theme.gap.block,
			display: 'flex',
			flexWrap: 'wrap',
			alignItems: 'center',
			justifyContent: 'space-between',
			gap: theme.gap.tight,
			color: theme.color.textFaint,
			fontSize: theme.fontSize.xs,
		},
	});
