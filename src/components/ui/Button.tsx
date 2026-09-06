import { useMemo } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, PropsWithChildren } from 'react';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type Variant = 'solid' | 'outline';

type CommonProps = PropsWithChildren<{ variant?: Variant }>;
type ButtonAsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };
type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };

export function Button(props: ButtonAsLink | ButtonAsButton) {
	const { variant = 'outline', children, ...rest } = props;
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { active, focused, bind } = useInteraction();
	const style = styles.root(variant === 'solid', active, focused);

	if (rest.as === 'a' || 'href' in rest) {
		const { as: _as, ...anchorProps } = rest as ButtonAsLink;
		return (
			<a {...anchorProps} {...bind} style={style}>
				{children}
			</a>
		);
	}

	const { as: _as, ...buttonProps } = rest as ButtonAsButton;
	return (
		<button type="button" {...buttonProps} {...bind} style={style}>
			{children}
		</button>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (solid: boolean, active: boolean, focused: boolean): CSSProperties => ({
			display: 'inline-flex',
			alignItems: 'center',
			gap: theme.gap.inline,
			padding: `${theme.space[2]}px ${theme.space[4]}px`,
			borderRadius: theme.radius.full,
			border: '1px solid',
			fontFamily: 'inherit',
			fontSize: theme.fontSize.sm,
			fontWeight: theme.font.medium,
			cursor: 'pointer',
			textDecoration: 'none',
			background: solid
				? active
					? theme.color.accentFillHover
					: theme.color.accentFill
				: active
					? theme.color.surfaceHover
					: theme.color.surface,
			borderColor: solid
				? active
					? theme.color.accentFillHover
					: theme.color.accentFill
				: active
					? theme.color.borderStrong
					: theme.color.border,
			color: solid ? theme.color.onAccent : theme.color.text,
			transition: `background ${theme.transition.fast}, border-color ${theme.transition.fast}`,
			...focusRing(focused, theme.color.accent),
		}),
	});
