import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import type { Experience } from '../../types/portfolio';
import { Section } from '../layout/Section';
import { Heading3 } from '../ui/Heading3';
import { Label } from '../ui/Label';

type ExperienceSectionProps = { items: Experience[] };

const createStyles = (theme: Theme) =>
	Object.freeze({
		list: {
			margin: 0,
			padding: 0,
			listStyle: 'none',
			display: 'grid',
			justifyItems: 'start',
			gap: theme.gap.stack,
		} satisfies CSSProperties,
		item: {
			display: 'grid',
			justifyItems: 'start',
			gap: theme.space[1],
		} satisfies CSSProperties,
		company: {
			margin: 0,
			color: theme.color.textMuted,
			fontSize: theme.fontSize.sm,
			lineHeight: 1.65,
		} satisfies CSSProperties,
	});

export function ExperienceSection({ items }: ExperienceSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section id="experience" title="Experience" subtitle="Where I've worked and what I owned.">
			<ol style={styles.list}>
				{items.map((item) => (
					<li key={`${item.company}-${item.role}`} style={styles.item}>
						<Label>{item.duration}</Label>
						<Heading3>{item.role}</Heading3>
						<p style={styles.company}>{item.company}</p>
					</li>
				))}
			</ol>
		</Section>
	);
}
