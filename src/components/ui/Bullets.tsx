import { useMemo } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type BulletsProps = { items: string[]; large?: boolean };

export function Bullets({ items, large = false }: BulletsProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<ul style={styles.list}>
			{items.map((item) => (
				<li key={item} style={large ? styles.itemLarge : styles.item}>
					<span aria-hidden="true" style={styles.marker} />
					{item}
				</li>
			))}
		</ul>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		list: {
			margin: 0,
			padding: 0,
			listStyle: 'none',
			display: 'grid',
			gap: theme.gap.inline,
			width: '100%',
		},
		item: {
			position: 'relative',
			paddingLeft: theme.gap.content,
			color: theme.color.textMuted,
			fontSize: theme.fontSize.sm,
		},
		itemLarge: {
			position: 'relative',
			paddingLeft: theme.gap.content,
			color: theme.color.textMuted,
			fontSize: theme.fontSize.base,
		},
		marker: {
			position: 'absolute',
			left: 0,
			top: '0.62em',
			width: 5,
			height: 5,
			borderRadius: theme.radius.full,
			background: theme.color.accentFill,
		},
	});
