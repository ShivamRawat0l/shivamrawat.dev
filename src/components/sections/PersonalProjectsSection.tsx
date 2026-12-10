import { useMemo } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import type { Project } from '../../types/portfolio';
import { Section } from '../layout/Section';
import { Card } from '../ui/Card';
import { Heading3 } from '../ui/Heading3';
import { StackTags } from '../ui/StackTags';
import { ProjectLinks } from './ProjectLinks';

type PersonalProjectsSectionProps = { items: Project[] };

export function PersonalProjectsSection({ items }: PersonalProjectsSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section id="projects" title="Side projects" subtitle="Libraries and apps I build in my own time.">
			<div style={styles.grid}>
				{items.map((item) => (
					<Card key={item.title}>
						<Heading3 large>{item.title}</Heading3>
						<p style={styles.description}>{item.description}</p>
						<StackTags items={item.stack} />
						{item.links?.length ? <ProjectLinks links={item.links} /> : null}
					</Card>
				))}
			</div>
		</Section>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		grid: {
			display: 'grid',
			alignItems: 'stretch',
			gap: 20,
			gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
		},
		description: {
			margin: 0,
			flexGrow: 1,
			fontSize: theme.fontSize.card,
			color: theme.color.textBody,
		},
	});
