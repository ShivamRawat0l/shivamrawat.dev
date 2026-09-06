import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { getTechIcon } from '../../utils/techIcons';
import { Row } from '../ui/Row';
import { Tag } from '../ui/Tag';

type SkillsStripProps = { skills: string[] };

const createStyles = (theme: Theme) =>
	Object.freeze({
		root: {
			marginTop: theme.gap.block,
		} satisfies CSSProperties,
	});

export function SkillsStrip({ skills }: SkillsStripProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<div aria-label="Core skills" style={styles.root}>
			<Row>
				{skills.map((skill) => {
					const Icon = getTechIcon(skill);
					return (
						<Tag key={skill}>
							<Icon aria-hidden="true" />
							{skill}
						</Tag>
					);
				})}
			</Row>
		</div>
	);
}
