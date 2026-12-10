import { useMemo } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, PropsWithChildren } from 'react';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type Variant = 'solid' | 'outline';
type Size = 'lg' | 'md' | 'sm';

type CommonProps = PropsWithChildren<{ variant?: Variant; size?: Size }>;
type ButtonAsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };
type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };

const HEIGHT: Record<Size, number> = { lg: 46, md: 44, sm: 38 };

export function Button(props: ButtonAsLink | ButtonAsButton) {
	const { variant = 'outline', size = 'lg', children, ...rest } = props;
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { active, focused, bind } = useInteraction();
	const style = styles.root(variant === 'solid', size, active, focused);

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
		root: (solid: boolean, size: Size, active: boolean, focused: boolean): CSSProperties => ({
			display: 'inline-flex',
			alignItems: 'center',
			gap: size === 'sm' ? theme.gap.inline : 10,
			boxSizing: 'border-box',
			height: HEIGHT[size],
			padding: `0 ${size === 'sm' ? theme.space[4] : solid ? 22 : 20}px`,
			borderRadius: theme.radius.full,
			border: '1px solid',
			fontFamily: 'inherit',
			fontSize: size === 'lg' ? theme.fontSize.control : theme.fontSize.sm,
			fontWeight: solid ? theme.font.semibold : theme.font.medium,
			lineHeight: 1,
			whiteSpace: 'nowrap',
			cursor: 'pointer',
			textDecoration: 'none',
			background: solid
				? active
					? theme.color.accentFillHover
					: theme.color.accentFill
				: size === 'lg'
					? theme.color.controlBackground
					: theme.color.subtleBackground,
			borderColor: solid
				? active
					? theme.color.accentFillHover
					: theme.color.accentFill
				: active
					? theme.color.accentFill
					: theme.color.controlBorder,
			color: solid ? theme.color.onAccent : active ? theme.color.text : theme.color.controlText,
			transition: `background ${theme.transition.fast}, border-color ${theme.transition.fast}, color ${theme.transition.fast}`,
			...focusRing(focused, theme.color.accent),
		}),
	});
