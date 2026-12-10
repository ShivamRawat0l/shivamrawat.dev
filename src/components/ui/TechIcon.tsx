import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import { getTechIcon } from '../../utils/techIcons';
import { getTechColor } from '../../utils/techColors';

type TechIconProps = { name: string };

export function TechIcon({ name }: TechIconProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const Icon = getTechIcon(name);

	return (
		<span aria-hidden="true" style={styles.root(getTechColor(name))}>
			<Icon />
		</span>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (color?: string): CSSProperties => ({
			display: 'inline-flex',
			alignItems: 'center',
			color: color ?? theme.color.textMuted,
			fontSize: '0.92em',
		}),
	});
