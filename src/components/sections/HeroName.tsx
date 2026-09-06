import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';

type HeroNameProps = { name: string; nameHindi: string };

const createStyles = (theme: Theme) =>
	Object.freeze({
		root: {
			margin: 0,
			display: 'inline-grid',
			fontSize: theme.fontSize.display,
			fontWeight: theme.font.weight.bold,
			lineHeight: 1.1,
			color: theme.color.text,
			cursor: 'default',
		} satisfies CSSProperties,
		latin: (hidden: boolean): CSSProperties => ({
			gridArea: '1 / 1',
			letterSpacing: '-0.035em',
			visibility: hidden ? 'hidden' : 'visible',
		}),
		hindi: (hidden: boolean): CSSProperties => ({
			gridArea: '1 / 1',
			visibility: hidden ? 'hidden' : 'visible',
		}),
	});

export function HeroName({ name, nameHindi }: HeroNameProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { hovered, bind } = useInteraction();

	return (
		<h1 {...bind} style={styles.root}>
			<span style={styles.latin(hovered)}>{name}</span>
			<span lang="hi" aria-hidden="true" style={styles.hindi(!hovered)}>
				{nameHindi}
			</span>
		</h1>
	);
}
