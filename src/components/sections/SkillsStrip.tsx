import { useMemo } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import type { SkillGroup } from '../../types/portfolio';
import { Section } from '../layout/Section';
import { Tag } from '../ui/Tag';
import { TechIcon } from '../ui/TechIcon';

type SkillsStripProps = { groups: SkillGroup[] };

export function SkillsStrip({ groups }: SkillsStripProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section
			id="skills"
			title="Core skills"
			subtitle="What I use day to day for mobile apps, the web and the backend.">
			<div style={styles.panel}>
				{groups.map((group) => (
					<div key={group.name} style={styles.group}>
						<p style={styles.name}>{group.name}</p>
						<div style={styles.chips}>
							{group.items.map((skill) => (
								<Tag key={skill} variant="largeSkillChip">
									<TechIcon name={skill} />
									{skill}
								</Tag>
							))}
						</div>
					</div>
				))}
			</div>
		</Section>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		panel: {
			display: 'flex',
			flexDirection: 'column',
			gap: 14,
			padding: theme.space[5],
			border: `1px solid ${theme.color.border}`,
			borderRadius: theme.radius.card,
			background: theme.color.controlBackground,
		},
		group: {
			display: 'flex',
			flexWrap: 'wrap',
			alignItems: 'baseline',
			gap: '8px 16px',
		},
		name: {
			margin: 0,
			flex: '0 0 110px',
			fontSize: theme.fontSize.label,
			fontWeight: theme.font.medium,
			color: theme.color.textMuted,
		},
		chips: {
			flex: '1 1 400px',
			display: 'flex',
			flexWrap: 'wrap',
			gap: theme.space[2],
		},
	});
