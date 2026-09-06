import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';

const createStyles = (theme: Theme) =>
	Object.freeze({
		root: {
			fontSize: theme.fontSize.xs,
			fontWeight: theme.font.weight.medium,
			letterSpacing: '0.1em',
			textTransform: 'uppercase',
			color: theme.color.textFaint,
			lineHeight: 1.6,
		} satisfies CSSProperties,
	});

export function Label({ children }: PropsWithChildren) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <span style={styles.root}>{children}</span>;
}
