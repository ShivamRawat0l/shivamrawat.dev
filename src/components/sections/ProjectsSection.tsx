import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import type { Project } from '../../types/portfolio';
import { getTechIcon } from '../../utils/techIcons';
import { Section } from '../layout/Section';
import { Bullets } from '../ui/Bullets';
import { Card } from '../ui/Card';
import { Heading3 } from '../ui/Heading3';
import { Row } from '../ui/Row';
import { Tag } from '../ui/Tag';
import { ProjectLinks } from './ProjectLinks';

type ProjectsSectionProps = { items: Project[] };

const createStyles = (theme: Theme) =>
	Object.freeze({
		grid: {
			display: 'grid',
			alignItems: 'stretch',
			gap: theme.gap.stack,
			gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))',
		} satisfies CSSProperties,
		description: {
			margin: 0,
			color: theme.color.textMuted,
			fontSize: theme.fontSize.base,
			lineHeight: 1.65,
		} satisfies CSSProperties,
	});

export function ProjectsSection({ items }: ProjectsSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section id="work" title="Client work" subtitle="Products shipped at Asteride, Grid Dynamics and Mutual Mobile.">
			<div style={styles.grid}>
				{items.map((item) => (
					<Card key={item.title}>
						<Heading3 large>{item.title}</Heading3>
						<p style={styles.description}>{item.description}</p>
						<Row>
							{item.stack.map((stack) => {
								const Icon = getTechIcon(stack);
								return (
									<Tag key={stack}>
										<Icon aria-hidden="true" />
										{stack}
									</Tag>
								);
							})}
						</Row>
						{item.points?.length ? <Bullets items={item.points} large /> : null}
						{item.links?.length ? <ProjectLinks links={item.links} /> : null}
					</Card>
				))}
			</div>
		</Section>
	);
}
