import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

/** `chip` = the larger skill chips, `tag` = the small stack tags on cards. */
type TagProps = PropsWithChildren<{ size?: 'chip' | 'tag' }>;

export function Tag({ children, size = 'tag' }: TagProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { hovered, bind } = useInteraction();
	const chip = size === 'chip';

	return (
		<span
			onMouseEnter={chip ? bind.onMouseEnter : undefined}
			onMouseLeave={chip ? bind.onMouseLeave : undefined}
			style={styles.root(chip, chip && hovered)}>
			{children}
		</span>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (chip: boolean, hovered: boolean): CSSProperties => ({
			display: 'inline-flex',
			alignItems: 'center',
			gap: chip ? 7 : theme.gap.icon,
			padding: chip ? '5px 12px' : '3px 10px',
			borderRadius: theme.radius.full,
			background: hovered ? theme.color.surfaceHover : theme.color.surface2,
			border: `1px solid ${hovered ? theme.color.borderHover : theme.color.border}`,
			color: chip ? theme.color.textControl : theme.color.textSoft,
			fontSize: chip ? theme.fontSize.chip : theme.fontSize.tag,
			lineHeight: chip ? 1.5 : 1.6,
			whiteSpace: 'nowrap',
			transition: `background ${theme.transition.fast}, border-color ${theme.transition.fast}`,
		}),
	});
