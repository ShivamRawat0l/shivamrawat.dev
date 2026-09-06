import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type RowProps = PropsWithChildren<{ gap?: number }>;

export function Row({ children, gap }: RowProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <div style={styles.root(gap)}>{children}</div>;
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (gap: number = theme.gap.inline): CSSProperties => ({
			display: 'flex',
			flexWrap: 'wrap',
			alignItems: 'center',
			gap,
			margin: 0,
			padding: 0,
			listStyle: 'none',
		}),
	});
