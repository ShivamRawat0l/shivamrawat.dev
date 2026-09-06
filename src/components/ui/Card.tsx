import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type CardProps = PropsWithChildren<{ style?: CSSProperties }>;

export function Card({ children, style }: CardProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <article style={style ? { ...styles.root, ...style } : styles.root}>{children}</article>;
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'flex-start',
			gap: theme.gap.content,
			padding: theme.gap.stack,
			borderRadius: theme.radius.lg,
			background: theme.color.surface,
			border: `1px solid ${theme.color.border}`,
			boxSizing: 'border-box',
			height: '100%',
		},
	});
