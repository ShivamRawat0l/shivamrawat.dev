import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

/** Small date / meta line above a heading. `accent` highlights the current role. */
type LabelProps = PropsWithChildren<{ accent?: boolean }>;

export function Label({ children, accent = false }: LabelProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <p style={styles.root(accent)}>{children}</p>;
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (accent: boolean): CSSProperties => ({
			margin: 0,
			fontSize: theme.fontSize.label,
			fontWeight: theme.font.medium,
			color: accent ? theme.color.accent : theme.color.textMuted,
		}),
	});
