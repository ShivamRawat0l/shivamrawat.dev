import { useMemo } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import type { RailItem } from './railItems';

type RailLinkProps = {
	item: RailItem;
	active: boolean;
	onNavigate: (id: string) => void;
	compact?: boolean;
};

export function RailLink({ item, active, onNavigate, compact = false }: RailLinkProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { hovered, focused, bind } = useInteraction();

	const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();
		onNavigate(item.id);
	};

	return (
		<a
			href={`#${item.id}`}
			aria-current={active ? 'true' : undefined}
			{...bind}
			onClick={onClick}
			style={styles.root(active, hovered, focused, compact)}>
			{item.label}
		</a>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (active: boolean, hovered: boolean, focused: boolean, compact: boolean): CSSProperties => ({
			display: 'flex',
			alignItems: 'center',
			boxSizing: 'border-box',
			padding: compact ? `${theme.space[1]}px ${theme.space[3]}px` : `${theme.space[2]}px ${theme.space[3]}px`,
			borderRadius: theme.radius.md,
			background: active || hovered ? theme.color.surface2 : 'transparent',
			color: active ? theme.color.text : theme.color.textMuted,
			fontSize: theme.fontSize.sm,
			fontWeight: active ? theme.font.semibold : theme.font.regular,
			textDecoration: 'none',
			whiteSpace: 'nowrap',
			transition: `background ${theme.transition.fast}, color ${theme.transition.fast}`,
			...focusRing(focused, theme.color.accent),
		}),
	});
