import { useMemo } from 'react';
import { FaArrowRight, FaMedium } from 'react-icons/fa';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';

type BlogSectionProps = { archiveUrl?: string };

export function BlogSection({ archiveUrl }: BlogSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section id="writing" title="Writing" subtitle="Notes on mobile engineering, native modules and the things I break along the way.">
			<div style={styles.root}>
				<p style={styles.copy}>
					I'm writing up a few things I've learned shipping server-driven UI, real-time features and React Native bridges. First
					post lands here shortly.
				</p>
				{archiveUrl ? (
					<Button as="a" href={archiveUrl} target="_blank" rel="noreferrer">
						<FaMedium aria-hidden="true" />
						Read my older posts on Medium
						<FaArrowRight aria-hidden="true" />
					</Button>
				) : null}
			</div>
		</Section>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: {
			display: 'grid',
			justifyItems: 'start',
			gap: theme.gap.content,
		},
		copy: {
			margin: 0,
			maxWidth: '40rem',
			color: theme.color.textMuted,
			fontSize: theme.fontSize.sm,
		},
	});
