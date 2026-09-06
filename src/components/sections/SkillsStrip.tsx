import { useMemo } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import { Row } from '../ui/Row';
import { Tag } from '../ui/Tag';
import { TechIcon } from '../ui/TechIcon';

type SkillsStripProps = { skills: string[] };

export function SkillsStrip({ skills }: SkillsStripProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<div aria-label="Core skills" style={styles.root}>
			<Row>
				{skills.map((skill) => (
					<Tag key={skill}>
						<TechIcon name={skill} />
						{skill}
					</Tag>
				))}
			</Row>
		</div>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			marginTop: theme.gap.block,
		},
	});
