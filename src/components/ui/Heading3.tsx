import { useMemo } from 'react';
import type { PropsWithChildren } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type Heading3Props = PropsWithChildren<{ large?: boolean }>;

export function Heading3({ children, large = false }: Heading3Props) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return <h3 style={large ? styles.large : styles.root}>{children}</h3>;
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			margin: 0,
			fontFamily: theme.font.headingFamily,
			fontSize: theme.fontSize.h3,
			fontWeight: theme.font.semibold,
			lineHeight: 1.4,
			color: theme.color.text,
		},
		large: {
			margin: 0,
			fontFamily: theme.font.headingFamily,
			fontSize: theme.fontSize.h3Large,
			fontWeight: theme.font.semibold,
			lineHeight: 1.35,
			color: theme.color.text,
		},
	});
