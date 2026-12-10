import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type LabelProps = PropsWithChildren<{ highlighted?: boolean }>;

export function Label({ children, highlighted = false }: LabelProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <p style={styles.root(highlighted)}>{children}</p>;
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (highlighted: boolean): CSSProperties => ({
			margin: 0,
			fontSize: theme.fontSize.label,
			fontWeight: theme.font.medium,
			color: highlighted ? theme.color.accent : theme.color.textMuted,
		}),
	});
