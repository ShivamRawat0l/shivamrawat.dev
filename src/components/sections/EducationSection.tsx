import { useMemo } from 'react';
import { FaEnvelope, FaGithub, FaPhone } from 'react-icons/fa';
import { profile } from '../../data/portfolio';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import type { Education } from '../../types/portfolio';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { Heading3 } from '../ui/Heading3';
import { Label } from '../ui/Label';
import { Row } from '../ui/Row';

type EducationSectionProps = { items: Education[] };

export function EducationSection({ items }: EducationSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section id="about" title="Education & contact" subtitle="Academic background, and the fastest ways to reach me.">
			<div style={styles.list}>
				{items.map((item) => (
					<div key={`${item.level}-${item.year}`} style={styles.item}>
						<Label>{item.year}</Label>
						<Heading3>{item.level}</Heading3>
						<p style={styles.school}>{item.school}</p>
					</div>
				))}
			</div>

			<div style={styles.contact}>
				<h2 style={styles.heading}>Let's build something.</h2>
				<p style={styles.copy}>Open to mobile engineering work — React Native, iOS, or the native glue between them.</p>
				<Row>
					<Button as="a" href={`mailto:${profile.email}`} variant="solid">
						<FaEnvelope aria-hidden="true" />
						{profile.email}
					</Button>
					<Button as="a" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
						<FaPhone aria-hidden="true" />
						{profile.phone}
					</Button>
					<Button as="a" href={profile.github} target="_blank" rel="noreferrer">
						<FaGithub aria-hidden="true" />
						{profile.githubHandle}
					</Button>
				</Row>
			</div>
		</Section>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		list: {
			display: 'grid',
			justifyItems: 'start',
			gap: theme.gap.stack,
		},
		item: {
			display: 'grid',
			justifyItems: 'start',
			gap: theme.space[1],
		},
		school: {
			margin: 0,
			color: theme.color.textMuted,
			fontSize: theme.fontSize.sm,
		},
		contact: {
			marginTop: theme.gap.block,
			display: 'grid',
			justifyItems: 'start',
			gap: theme.gap.content,
		},
		heading: {
			margin: 0,
			fontSize: theme.fontSize.h2,
			fontWeight: theme.font.bold,
			lineHeight: 1.15,
			color: theme.color.text,
		},
		copy: {
			margin: 0,
			color: theme.color.textMuted,
			fontSize: theme.fontSize.sm,
		},
	});
