import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type CardProps = PropsWithChildren<{
	/** Green-tinted card used for the contact block. */
	accent?: boolean;
	gap?: number;
	style?: CSSProperties;
}>;

export function Card({ children, accent = false, gap, style }: CardProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { hovered, bind } = useInteraction();

	return (
		<article
			onMouseEnter={bind.onMouseEnter}
			onMouseLeave={bind.onMouseLeave}
			style={{ ...styles.root(accent, hovered, gap), ...style }}>
			{children}
		</article>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (accent: boolean, hovered: boolean, gap: number = 14): CSSProperties => ({
			display: 'flex',
			flexDirection: 'column',
			gap,
			padding: 28,
			borderRadius: theme.radius.card,
			background: accent ? theme.color.accentSurface : theme.color.surface,
			border: `1px solid ${accent ? theme.color.accentBorder : hovered ? theme.color.borderHover : theme.color.border}`,
			boxSizing: 'border-box',
			height: '100%',
			minWidth: 0,
			transition: `border-color ${theme.transition.base}`,
		}),
	});
