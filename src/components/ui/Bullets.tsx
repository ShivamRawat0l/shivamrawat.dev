import { useMemo } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type BulletsProps = { items: string[] };

export function Bullets({ items }: BulletsProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<ul style={styles.list}>
			{items.map((item) => (
				<li key={item} style={styles.item}>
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
			display: 'flex',
			flexDirection: 'column',
			gap: 10,
		},
		item: {
			position: 'relative',
			paddingLeft: 20,
			color: theme.color.secondaryText,
			fontSize: theme.fontSize.control,
			lineHeight: 1.65,
		},
		marker: {
			position: 'absolute',
			left: 2,
			top: 10,
			width: 6,
			height: 6,
			borderRadius: theme.radius.full,
			background: theme.color.accentFill,
		},
	});
