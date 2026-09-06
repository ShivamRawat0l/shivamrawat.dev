import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { FaDesktop, FaMoon, FaSun } from 'react-icons/fa';
import type { IconType } from 'react-icons';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useThemeContext } from '../../theme/ThemeProvider';
import type { Theme, ThemePreference } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

const LABEL: Record<ThemePreference, string> = {
	system: 'System theme',
	light: 'Light theme',
	dark: 'Dark theme',
};

const ICON: Record<ThemePreference, IconType> = {
	system: FaDesktop,
	light: FaSun,
	dark: FaMoon,
};

export function ThemeButton() {
	const { theme, preference, cycle } = useThemeContext();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { active, focused, bind } = useInteraction();
	const Icon = ICON[preference];

	return (
		<button
			type="button"
			onClick={cycle}
			title={LABEL[preference]}
			aria-label={`${LABEL[preference]} — click to change`}
			{...bind}
			style={styles.root(active, focused)}>
			<Icon aria-hidden="true" />
		</button>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (active: boolean, focused: boolean): CSSProperties => ({
			position: 'fixed',
			top: theme.layout.edge,
			right: theme.layout.edge,
			zIndex: 45,
			display: 'grid',
			placeItems: 'center',
			width: 38,
			height: 38,
			padding: 0,
			boxSizing: 'border-box',
			borderRadius: theme.radius.full,
			border: `1px solid ${active ? theme.color.borderStrong : theme.color.border}`,
			background: active ? theme.color.surfaceHover : theme.color.surface,
			color: active ? theme.color.text : theme.color.textMuted,
			fontFamily: 'inherit',
			fontSize: theme.fontSize.sm,
			cursor: 'pointer',
			transition: `color ${theme.transition.fast}, border-color ${theme.transition.fast}, background ${theme.transition.fast}`,
			...focusRing(focused, theme.color.accent),
		}),
	});
