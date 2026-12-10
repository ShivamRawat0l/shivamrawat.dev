import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import { FaDownload } from 'react-icons/fa';
import { FiBriefcase, FiCheck, FiCopy, FiEye, FiMapPin, FiSmartphone } from 'react-icons/fi';
import { profile, yearsOfExperience } from '../../data/portfolio';
import { useCopy } from '../../hooks/useCopy';
import { useVisitorCount } from '../../hooks/useVisitorCount';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import type { SocialLink } from '../../types/portfolio';
import { Button } from '../ui/Button';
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
	const { copied, copy } = useCopy();
	const CopyIcon = copied ? FiCheck : FiCopy;

	return (
		<header id="top" style={styles.root}>
			<motion.p {...fadeUp} transition={{ duration: 0.4 }} style={styles.status}>
				<span aria-hidden="true" style={styles.dot} />
				{profile.availability}
			</motion.p>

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
					<FiBriefcase aria-hidden="true" style={styles.factIcon} />
					{yearsOfExperience}+ years experience
				</li>
				<li style={styles.fact}>
					<FiMapPin aria-hidden="true" style={styles.factIcon} />
					{profile.location}
				</li>
				<li style={styles.fact}>
					<FiSmartphone aria-hidden="true" style={styles.factIcon} />
					iOS · Android · Web
				</li>
				{visitors !== null && (
					<li style={styles.fact}>
						<FiEye aria-hidden="true" style={styles.factIcon} />
						{visitors.toLocaleString('en-IN')} {visitors === 1 ? 'visitor' : 'visitors'}
					</li>
				)}
			</motion.ul>

			<motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.2 }} style={styles.actions}>
				<Button as="a" href={profile.resume} download="Shivam-Rawat-Resume.pdf" variant="solid">
					<FaDownload aria-hidden="true" />
					Download resume
				</Button>
				<Button onClick={() => copy(profile.email)} title="Copy email address">
					{profile.email}
					<CopyIcon aria-hidden="true" style={styles.copyIcon(copied)} />
					<span role="status" style={styles.screenReaderOnly}>
						{copied ? 'Copied email address' : ''}
					</span>
				</Button>
				<SocialLinks links={links} />
			</motion.div>
		</header>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'flex-start',
			gap: 22,
			scrollMarginTop: theme.gap.header,
		},
		status: {
			margin: 0,
			display: 'inline-flex',
			alignItems: 'center',
			gap: theme.gap.inline,
			padding: '6px 14px',
			borderRadius: theme.radius.full,
			border: `1px solid ${theme.color.border}`,
			background: theme.color.controlBackground,
			fontSize: theme.fontSize.label,
			lineHeight: 1.5,
			color: theme.color.textBody,
		},
		dot: {
			width: 8,
			height: 8,
			borderRadius: theme.radius.full,
			background: theme.color.accentFill,
			boxShadow: `0 0 0 4px ${theme.color.availabilityDotGlow}`,
		},
		role: {
			margin: 0,
			fontFamily: theme.font.headingFamily,
			fontSize: theme.fontSize.role,
			fontWeight: theme.font.medium,
			lineHeight: 1.35,
			color: theme.color.text,
		},
		summary: {
			margin: 0,
			maxWidth: 640,
			fontSize: theme.fontSize.lg,
			color: theme.color.textBody,
		},
		facts: {
			margin: 0,
			padding: 0,
			listStyle: 'none',
			display: 'flex',
			flexWrap: 'wrap',
			alignItems: 'center',
			gap: '8px 20px',
			fontSize: theme.fontSize.sm,
			color: theme.color.textMuted,
		},
		fact: {
			display: 'inline-flex',
			alignItems: 'center',
			gap: theme.gap.inline,
		},
		factIcon: {
			width: 16,
			height: 16,
			flexShrink: 0,
			color: theme.color.accent,
		},
		copyIcon: (copied: boolean): CSSProperties => ({
			width: 15,
			height: 15,
			color: copied ? theme.color.accent : theme.color.textMuted,
		}),
		screenReaderOnly: {
			position: 'absolute',
			width: 1,
			height: 1,
			overflow: 'hidden',
			clip: 'rect(0 0 0 0)',
			whiteSpace: 'nowrap',
		},
		actions: {
			display: 'flex',
			flexWrap: 'wrap',
			alignItems: 'center',
			gap: theme.space[3],
			marginTop: 6,
		},
	});
