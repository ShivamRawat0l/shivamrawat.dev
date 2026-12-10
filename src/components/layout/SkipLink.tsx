import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type SkipLinkProps = { targetId: string };

export function SkipLink({ targetId }: SkipLinkProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { focused, bind } = useInteraction();

	return (
		<a href={`#${targetId}`} {...bind} style={styles.root(focused)}>
			Skip to content
		</a>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (focused: boolean): CSSProperties => ({
			position: 'fixed',
			left: theme.layout.edge,
			top: theme.layout.edge,
			zIndex: 100,
			padding: `${theme.space[2]}px ${theme.space[4]}px`,
			borderRadius: theme.radius.md,
			background: theme.color.text,
			color: theme.color.background,
			fontSize: theme.fontSize.sm,
			textDecoration: 'none',
			transform: focused ? 'translateY(0)' : 'translateY(-200%)',
			transition: `transform ${theme.transition.fast}`,
		}),
	});
