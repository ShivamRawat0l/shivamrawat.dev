import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type HeroNameProps = { name: string; nameHindi: string };

export function HeroName({ name, nameHindi }: HeroNameProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { hovered, bind } = useInteraction();

	return (
		<h1 {...bind} style={styles.root}>
			<span style={styles.viewport}>
				<span style={styles.latin(hovered)}>{name}</span>
				<span lang="hi" aria-hidden="true" style={styles.hindi(hovered)}>
					{nameHindi}
				</span>
			</span>
		</h1>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			margin: 0,
			fontSize: theme.fontSize.display,
			fontWeight: theme.font.black,
			lineHeight: 1.05,
			color: theme.color.text,
			cursor: 'default',
		},
		viewport: {
			position: 'relative',
			display: 'inline-grid',
			overflow: 'hidden',
			verticalAlign: 'bottom',
		},
		latin: (hovered: boolean): CSSProperties => ({
			gridArea: '1 / 1',
			transform: hovered ? 'translateY(-100%)' : 'translateY(0)',
			transition: `transform ${theme.transition.base}`,
		}),
		hindi: (hovered: boolean): CSSProperties => ({
			position: 'absolute',
			inset: 0,
			display: 'flex',
			alignItems: 'center',
			fontSize: '0.68em',
			transform: hovered ? 'translateY(0)' : 'translateY(102%)',
			transition: `transform ${theme.transition.base}`,
		}),
	});
