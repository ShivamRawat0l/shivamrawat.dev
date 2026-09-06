import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { FaArrowRight, FaMedium } from 'react-icons/fa';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';

type BlogSectionProps = { archiveUrl?: string };

const createStyles = (theme: Theme) =>
	Object.freeze({
		root: {
			display: 'grid',
			justifyItems: 'start',
			gap: theme.gap.content,
		} satisfies CSSProperties,
		copy: {
			margin: 0,
			maxWidth: '40rem',
			color: theme.color.textMuted,
			fontSize: theme.fontSize.sm,
			lineHeight: 1.65,
		} satisfies CSSProperties,
	});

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
