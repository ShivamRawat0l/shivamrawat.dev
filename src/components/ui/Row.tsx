import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';

type RowProps = PropsWithChildren<{ gap?: number }>;

const createStyles = (theme: Theme) =>
	Object.freeze({
		root: (gap: number): CSSProperties => ({
			display: 'flex',
			flexWrap: 'wrap',
			alignItems: 'center',
			gap,
			margin: 0,
			padding: 0,
			listStyle: 'none',
		}),
		defaultGap: theme.gap.inline,
	});

export function Row({ children, gap }: RowProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <div style={styles.root(gap ?? styles.defaultGap)}>{children}</div>;
}
