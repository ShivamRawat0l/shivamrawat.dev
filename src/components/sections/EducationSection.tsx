import { useMemo } from 'react';
import { FaEnvelope, FaGithub, FaPhoneAlt } from 'react-icons/fa';
import { profile } from '../../data/portfolio';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import type { Education } from '../../types/portfolio';
import { Section } from '../layout/Section';
import { Card } from '../ui/Card';
import { CopyText } from '../ui/CopyText';
import { Heading3 } from '../ui/Heading3';
import { Label } from '../ui/Label';
import { TextLink } from '../ui/TextLink';

type EducationSectionProps = { items: Education[] };

export function EducationSection({ items }: EducationSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section id="about" title="Education & contact" subtitle="Where I studied, and how to get in touch.">
			<div style={styles.grid}>
				{items.map((item) => (
					<Card key={`${item.level}-${item.year}`} gap={6}>
						<Label>{item.year}</Label>
						<Heading3>{item.level}</Heading3>
						<p style={styles.school}>{item.school}</p>
					</Card>
				))}

				<Card greenTinted gap={12}>
					<h3 style={styles.heading}>Let's work together</h3>
					<p style={styles.copy}>I'm looking for mobile roles in React Native or iOS. Drop me an email or give me a call.</p>
					<div style={styles.links}>
						<CopyText textToCopy={profile.email} screenReaderName="email address" leadingIcon={<FaEnvelope aria-hidden="true" />} />
						<CopyText textToCopy={profile.phone} screenReaderName="phone number" leadingIcon={<FaPhoneAlt aria-hidden="true" />} />
						<TextLink href={profile.github} size={theme.fontSize.control}>
							<FaGithub aria-hidden="true" />
							{profile.githubHandle}
						</TextLink>
					</div>
				</Card>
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
			gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
		},
		school: {
			margin: 0,
			color: theme.color.secondaryText,
		},
		heading: {
			margin: 0,
			fontFamily: theme.font.headingFamily,
			fontSize: '1.5rem',
			fontWeight: theme.font.semibold,
			lineHeight: 1.3,
			color: theme.color.text,
		},
		copy: {
			margin: 0,
			fontSize: theme.fontSize.card,
			color: theme.color.textBody,
		},
		links: {
			display: 'flex',
			flexDirection: 'column',
			gap: theme.space[2],
			marginTop: 4,
		},
	});
