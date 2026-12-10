import { useMemo } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import type { Project } from '../../types/portfolio';
import { Section } from '../layout/Section';
import { Bullets } from '../ui/Bullets';
import { Card } from '../ui/Card';
import { Heading3 } from '../ui/Heading3';
import { StackTags } from '../ui/StackTags';
import { TextLink } from '../ui/TextLink';
import { linkIcons } from './ProjectLinks';

type ProjectsSectionProps = { items: Project[] };

export function ProjectsSection({ items }: ProjectsSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section id="work" title="Projects" subtitle="Apps I worked on at Asteride, Grid Dynamics and Mutual Mobile.">
			<div style={styles.grid}>
				{items.map((item) => (
					<Card key={item.title}>
						<Heading3 large>{item.title}</Heading3>
						<p style={styles.description}>{item.description}</p>
						<StackTags items={item.stack} />
						<div aria-hidden="true" style={styles.rule} />
						{item.points?.length ? <Bullets items={item.points} /> : null}
						{item.links?.length ? (
							<div style={styles.links}>
								{item.links.map((link) => {
									const { icon: Icon, color } = linkIcons[link.label];
									return (
										<TextLink key={link.url} href={link.url}>
											<Icon aria-hidden="true" color={color} />
											View on {link.label} →
										</TextLink>
									);
								})}
							</div>
						) : null}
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
			fontSize: theme.fontSize.card,
			color: theme.color.textBody,
		},
		links: {
			display: 'flex',
			flexWrap: 'wrap',
			gap: `${theme.space[2]}px ${theme.space[5]}px`,
		},
		rule: {
			height: 1,
			background: theme.color.divider,
		},
	});
