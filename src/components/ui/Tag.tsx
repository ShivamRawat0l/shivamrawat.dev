import { useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type TagProps = PropsWithChildren<{ variant?: 'largeSkillChip' | 'smallStackTag' }>;

export function Tag({ children, variant = 'smallStackTag' }: TagProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { hovered, bind } = useInteraction();
	const chip = variant === 'largeSkillChip';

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
			background: hovered ? theme.color.surfaceHover : theme.color.subtleBackground,
			border: `1px solid ${hovered ? theme.color.borderHover : theme.color.border}`,
			color: chip ? theme.color.controlText : theme.color.secondaryText,
			fontSize: chip ? theme.fontSize.chip : theme.fontSize.tag,
			lineHeight: chip ? 1.5 : 1.6,
			whiteSpace: 'nowrap',
			transition: `background ${theme.transition.fast}, border-color ${theme.transition.fast}`,
		}),
	});
