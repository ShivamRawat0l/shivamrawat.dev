import { useMemo } from 'react';
import type { PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

export function Label({ children }: PropsWithChildren) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <span style={styles.root}>{children}</span>;
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			fontSize: theme.fontSize.xs,
			fontWeight: theme.font.semibold,
			textTransform: 'uppercase',
			color: theme.color.textFaint,
		},
	});
