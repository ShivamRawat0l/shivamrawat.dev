import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type TextLinkProps = PropsWithChildren<{ href: string }>;

export function TextLink({ href, children }: TextLinkProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { active, focused, bind } = useInteraction();

	return (
		<a href={href} target="_blank" rel="noreferrer" {...bind} style={styles.root(active, focused)}>
			{children}
		</a>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (active: boolean, focused: boolean): CSSProperties => ({
			display: 'inline-flex',
			alignItems: 'center',
			gap: theme.gap.icon,
			color: active ? theme.color.accentStrong : theme.color.accent,
			fontSize: theme.fontSize.sm,
			fontWeight: theme.font.medium,
			textDecoration: active ? 'underline' : 'none',
			textUnderlineOffset: 3,
			...focusRing(focused, theme.color.accent),
		}),
	});
