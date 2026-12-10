import { useMemo } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type HeroNameProps = { name: string; nameHindi: string };

export function HeroName({ name, nameHindi }: HeroNameProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<div>
			<h1 style={styles.name}>{name}</h1>
			<p lang="hi" aria-hidden="true" style={styles.hindi}>
				{nameHindi}
			</p>
		</div>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		name: {
			margin: 0,
			fontFamily: theme.font.headingFamily,
			fontSize: theme.fontSize.display,
			fontWeight: theme.font.bold,
			lineHeight: 1.05,
			letterSpacing: '-0.03em',
			color: theme.color.text,
		},
		hindi: {
			margin: '8px 0 0',
			fontFamily: theme.font.headingFamily,
			fontSize: '1.25rem',
			fontWeight: theme.font.medium,
			color: theme.color.textFaint,
		},
	});
