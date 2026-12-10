import { useMemo } from 'react';
import type { AnchorHTMLAttributes, CSSProperties, PropsWithChildren } from 'react';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type TextLinkProps = PropsWithChildren<{ href: string; external?: boolean; size?: string }> &
	Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'aria-label'>;

export function TextLink({ href, external = true, size, children, ...rest }: TextLinkProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { active, focused, bind } = useInteraction();

	return (
		<a
			href={href}
			{...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
			{...rest}
			{...bind}
			style={styles.root(active, focused, size ?? theme.fontSize.sm)}>
			{children}
		</a>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (active: boolean, focused: boolean, fontSize: string): CSSProperties => ({
			alignSelf: 'flex-start',
			display: 'inline-flex',
			alignItems: 'center',
			gap: theme.gap.inline,
			color: active ? theme.color.linkHover : theme.color.link,
			fontSize,
			fontWeight: theme.font.medium,
			textDecoration: 'none',
			transition: `color ${theme.transition.fast}`,
			...focusRing(focused, theme.color.accent),
		}),
	});
