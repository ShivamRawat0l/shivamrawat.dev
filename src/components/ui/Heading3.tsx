import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';

type Heading3Props = PropsWithChildren<{ large?: boolean }>;

const createStyles = (theme: Theme) =>
	Object.freeze({
		root: {
			margin: 0,
			fontSize: theme.fontSize.h3,
			fontWeight: theme.font.weight.semibold,
			letterSpacing: '-0.01em',
			lineHeight: 1.3,
			color: theme.color.text,
		} satisfies CSSProperties,
		large: {
			margin: 0,
			fontSize: theme.fontSize.h3Large,
			fontWeight: theme.font.weight.semibold,
			letterSpacing: '-0.015em',
			lineHeight: 1.25,
			color: theme.color.text,
		} satisfies CSSProperties,
	});

export function Heading3({ children, large = false }: Heading3Props) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <h3 style={large ? styles.large : styles.root}>{children}</h3>;
}
