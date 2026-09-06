import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';

type BulletsProps = { items: string[]; large?: boolean };

const createStyles = (theme: Theme) =>
	Object.freeze({
		list: {
			margin: 0,
			padding: 0,
			listStyle: 'none',
			display: 'grid',
			gap: theme.gap.inline,
			width: '100%',
		} satisfies CSSProperties,
		item: {
			position: 'relative',
			paddingLeft: theme.gap.content,
			color: theme.color.textMuted,
			fontSize: theme.fontSize.sm,
			lineHeight: 1.6,
		} satisfies CSSProperties,
		itemLarge: {
			position: 'relative',
			paddingLeft: theme.gap.content,
			color: theme.color.textMuted,
			fontSize: theme.fontSize.base,
			lineHeight: 1.65,
		} satisfies CSSProperties,
		marker: {
			position: 'absolute',
			left: 0,
			top: '0.62em',
			width: 5,
			height: 5,
			borderRadius: theme.radius.full,
			background: theme.color.accentFill,
		} satisfies CSSProperties,
	});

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
