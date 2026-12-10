import { useMemo } from 'react';
import { FaMedium } from 'react-icons/fa';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';
import { Section } from '../layout/Section';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

type BlogSectionProps = { archiveUrl?: string };

export function BlogSection({ archiveUrl }: BlogSectionProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	return (
		<Section id="writing" title="Writing" subtitle="What I write about mobile development, native modules and the bugs I run into.">
			<Card gap={20} style={styles.card}>
				<p style={styles.copy}>
					I'm writing up a few things I've learned shipping server-driven UI, real-time features and React Native bridges. The
					first post lands here shortly.
				</p>
				{archiveUrl ? (
					<Button as="a" size="md" href={archiveUrl} target="_blank" rel="noreferrer">
						<FaMedium aria-hidden="true" />
						Older posts on Medium
					</Button>
				) : null}
			</Card>
		</Section>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		card: {
			flexDirection: 'row',
			flexWrap: 'wrap',
			alignItems: 'center',
			justifyContent: 'space-between',
		},
		copy: {
			margin: 0,
			flex: '1 1 380px',
			fontSize: theme.fontSize.card,
			color: theme.color.textBody,
		},
	});
