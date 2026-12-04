import { useMemo } from 'react';
import { motion } from 'motion/react';
import { FaArrowRight, FaBriefcase, FaDownload, FaEnvelope, FaEye, FaMapMarkerAlt, FaMobileAlt } from 'react-icons/fa';
import { profile, yearsOfExperience } from '../../data/portfolio';
import { useVisitorCount } from '../../hooks/useVisitorCount';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import type { SocialLink } from '../../types/portfolio';
import { Button } from '../ui/Button';
import { Row } from '../ui/Row';
import { HeroName } from './HeroName';
import { SocialLinks } from './SocialLinks';

type HeroSectionProps = { links: SocialLink[] };

const fadeUp = {
	initial: { opacity: 0, y: 12 },
	animate: { opacity: 1, y: 0 },
};

export function HeroSection({ links }: HeroSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const visitors = useVisitorCount();

	return (
		<header id="top" style={styles.root}>
			<motion.span {...fadeUp} transition={{ duration: 0.4 }} style={styles.status}>
				<span aria-hidden="true" style={styles.dot} />
				{profile.availability}
			</motion.span>

			<motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.05 }}>
				<HeroName name={profile.name} nameHindi={profile.nameHindi} />
			</motion.div>

			<motion.p {...fadeUp} transition={{ duration: 0.45, delay: 0.1 }} style={styles.role}>
				Senior React Native &amp; iOS Engineer
			</motion.p>

			<motion.p {...fadeUp} transition={{ duration: 0.45, delay: 0.15 }} style={styles.summary}>
				{profile.summary}
			</motion.p>

			<motion.ul {...fadeUp} transition={{ duration: 0.45, delay: 0.18 }} style={styles.facts}>
				<li style={styles.fact}>
					<FaBriefcase aria-hidden="true" />
					{yearsOfExperience}+ years
				</li>
				<li style={styles.fact}>
					<FaMapMarkerAlt aria-hidden="true" />
					{profile.location}
				</li>
				<li style={styles.fact}>
					<FaMobileAlt aria-hidden="true" />
					iOS · Android · Web
				</li>
				{visitors !== null && (
					<li style={styles.fact}>
						<FaEye aria-hidden="true" />
						{visitors.toLocaleString('en-IN')} {visitors === 1 ? 'visitor' : 'visitors'}
					</li>
				)}
			</motion.ul>

			<motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.2 }}>
				<Row>
					<Button as="a" href={`mailto:${profile.email}`} variant="solid">
						<FaEnvelope aria-hidden="true" />
						Get in touch
						<FaArrowRight aria-hidden="true" />
					</Button>
					<Button as="a" href={profile.resume} download="Shivam-Rawat-Resume.pdf">
						<FaDownload aria-hidden="true" />
						Resume
					</Button>
					<SocialLinks links={links} />
				</Row>
			</motion.div>
		</header>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			display: 'grid',
			justifyItems: 'start',
			gap: theme.gap.stack,
			paddingTop: theme.gap.block,
		},
		status: {
			display: 'inline-flex',
			alignItems: 'center',
			gap: theme.gap.icon,
			padding: `${theme.space[1]}px ${theme.space[3]}px`,
			borderRadius: theme.radius.full,
			border: `1px solid ${theme.color.border}`,
			background: theme.color.surface,
			fontSize: theme.fontSize.xs,
			color: theme.color.textMuted,
		},
		dot: {
			width: 7,
			height: 7,
			borderRadius: theme.radius.full,
			background: theme.color.accentFill,
		},
		role: {
			margin: 0,
			fontSize: 'clamp(1.125rem, 2.6vw, 1.375rem)',
			fontWeight: theme.font.light,
			lineHeight: 1.3,
			color: theme.color.text,
		},
		summary: {
			margin: 0,
			maxWidth: '36rem',
			color: theme.color.textMuted,
			fontSize: theme.fontSize.lg,
		},
		facts: {
			margin: 0,
			padding: 0,
			listStyle: 'none',
			display: 'flex',
			flexWrap: 'wrap',
			alignItems: 'center',
			gap: `${theme.gap.inline}px ${theme.gap.stack}px`,
		},
		fact: {
			display: 'inline-flex',
			alignItems: 'center',
			gap: theme.gap.icon,
			fontSize: theme.fontSize.xs,
			textTransform: 'uppercase',
			color: theme.color.textMuted,
		},
	});
