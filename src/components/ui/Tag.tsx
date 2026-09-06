import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';

const createStyles = (theme: Theme) =>
	Object.freeze({
		root: {
			display: 'inline-flex',
			alignItems: 'center',
			gap: theme.gap.icon,
			padding: `${theme.space[1]}px ${theme.space[3]}px`,
			borderRadius: theme.radius.full,
			background: theme.color.surface2,
			border: `1px solid ${theme.color.border}`,
			color: theme.color.textMuted,
			fontSize: theme.fontSize.xs,
			lineHeight: 1.6,
			whiteSpace: 'nowrap',
		} satisfies CSSProperties,
	});

export function Tag({ children }: PropsWithChildren) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <span style={styles.root}>{children}</span>;
}
