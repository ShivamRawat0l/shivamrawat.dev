import { useMemo } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type IconLinkProps = { href: string; label: string; icon: ReactNode };

export function IconLink({ href, label, icon }: IconLinkProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { active, focused, bind } = useInteraction();

	return (
		<a href={href} target="_blank" rel="noreferrer" title={label} aria-label={label} {...bind} style={styles.root(active, focused)}>
			{icon}
		</a>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (active: boolean, focused: boolean): CSSProperties => ({
			display: 'grid',
			placeItems: 'center',
			width: 46,
			height: 46,
			boxSizing: 'border-box',
			borderRadius: theme.radius.full,
			border: `1px solid ${active ? theme.color.accentFill : theme.color.controlBorder}`,
			background: theme.color.controlBackground,
			color: active ? theme.color.text : theme.color.secondaryText,
			fontSize: 18,
			transition: `color ${theme.transition.fast}, border-color ${theme.transition.fast}`,
			...focusRing(focused, theme.color.accent),
		}),
	});
