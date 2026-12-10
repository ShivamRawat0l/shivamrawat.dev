import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FaArrowUp } from 'react-icons/fa';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useMaxWidth } from '../../hooks/useMediaQuery';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

// Shown once the hero is mostly out of view.
const SHOW_AFTER = 600;
// Height of the compact section strip pinned to the bottom, so the button sits above it.
const STRIP_HEIGHT = 56;

export function BackToTop() {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const compact = useMaxWidth(theme.layout.railBreakpoint);
	const { active, focused, bind } = useInteraction();
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > SHOW_AFTER);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const scrollUp = () => {
		const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
		history.replaceState(null, '', '#top');
	};

	return (
		<AnimatePresence>
			{visible && (
				<motion.button
					type="button"
					onClick={scrollUp}
					title="Back to top"
					aria-label="Back to top"
					initial={{ opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: 8 }}
					transition={{ duration: 0.2 }}
					{...bind}
					style={styles.root(compact, active, focused)}>
					<FaArrowUp aria-hidden="true" />
				</motion.button>
			)}
		</AnimatePresence>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (compact: boolean, active: boolean, focused: boolean): CSSProperties => ({
			position: 'fixed',
			right: theme.layout.edge,
			bottom: compact ? `calc(${STRIP_HEIGHT + theme.space[3]}px + env(safe-area-inset-bottom, 0px))` : theme.layout.edge,
			zIndex: 45,
			display: 'grid',
			placeItems: 'center',
			width: 44,
			height: 44,
			padding: 0,
			boxSizing: 'border-box',
			borderRadius: theme.radius.full,
			border: `1px solid ${active ? theme.color.borderStrong : theme.color.border}`,
			background: active ? theme.color.surfaceHover : theme.color.surface,
			color: active ? theme.color.accent : theme.color.textMuted,
			fontFamily: 'inherit',
			fontSize: theme.fontSize.sm,
			cursor: 'pointer',
			transition: `color ${theme.transition.fast}, border-color ${theme.transition.fast}, background ${theme.transition.fast}`,
			...focusRing(focused, theme.color.accent),
		}),
	});
