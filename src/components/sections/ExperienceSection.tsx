import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { yearsOfExperience } from '../../data/portfolio';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import type { Experience } from '../../types/portfolio';
import { Section } from '../layout/Section';
import { Heading3 } from '../ui/Heading3';
import { Label } from '../ui/Label';

type ExperienceSectionProps = { items: Experience[] };

export function ExperienceSection({ items }: ExperienceSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section
			id="experience"
			title="Experience"
			subtitle={`${yearsOfExperience}+ years of building React Native and iOS apps, starting as an intern at Mutual Mobile and now a senior engineer at Asteride.`}>
			<ol style={styles.list}>
				{items.map((item) => (
					<li key={`${item.company}-${item.role}`} style={styles.item}>
						<span aria-hidden="true" style={styles.marker(Boolean(item.current))} />
						<Label accent={item.current}>{item.duration}</Label>
						<div style={styles.role}>
							<Heading3>{item.role}</Heading3>
						</div>
						<p style={styles.company}>{item.company}</p>
					</li>
				))}
			</ol>
		</Section>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		list: {
			margin: 0,
			padding: '0 0 0 28px',
			listStyle: 'none',
			borderLeft: `2px solid ${theme.color.divider}`,
			display: 'flex',
			flexDirection: 'column',
			gap: theme.space[6],
		},
		item: {
			position: 'relative',
		},
		// The current role gets a filled dot; past roles a hollow ring. Both sit on the line.
		marker: (current: boolean): CSSProperties =>
			current
				? {
						position: 'absolute',
						left: -36,
						top: 6,
						width: 14,
						height: 14,
						borderRadius: theme.radius.full,
						background: theme.color.accentFill,
						boxShadow: `0 0 0 5px ${theme.color.bg}`,
					}
				: {
						position: 'absolute',
						left: -35,
						top: 7,
						width: 12,
						height: 12,
						boxSizing: 'border-box',
						borderRadius: theme.radius.full,
						background: theme.color.bg,
						border: `2px solid ${theme.color.marker}`,
					},
		role: {
			marginTop: 4,
		},
		company: {
			margin: 0,
			color: theme.color.textSoft,
		},
	});
