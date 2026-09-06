import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useMaxWidth } from '../../hooks/useMediaQuery';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { RailLink } from './RailLink';
import { RAIL_ITEMS } from './railItems';

type SectionRailProps = {
	active: string;
	onNavigate: (id: string) => void;
};

const createStyles = (theme: Theme) =>
	Object.freeze({
		rail: {
			position: 'sticky',
			top: 0,
			alignSelf: 'start',
			height: '100dvh',
			width: theme.layout.railWidth,
			flexShrink: 0,
			boxSizing: 'border-box',
			display: 'flex',
			flexDirection: 'column',
			justifyContent: 'center',
			alignItems: 'stretch',
			gap: theme.space[1],
			padding: theme.layout.edge,
		} satisfies CSSProperties,
		strip: {
			position: 'fixed',
			left: 0,
			right: 0,
			bottom: 0,
			zIndex: 40,
			display: 'flex',
			alignItems: 'center',
			gap: theme.space[1],
			padding: `${theme.space[2]}px ${theme.space[3]}px calc(${theme.space[2]}px + env(safe-area-inset-bottom, 0px))`,
			background: theme.color.overlay,
			backdropFilter: 'saturate(160%) blur(12px)',
			WebkitBackdropFilter: 'saturate(160%) blur(12px)',
			overflowX: 'auto',
			scrollbarWidth: 'none',
		} satisfies CSSProperties,
	});

export function SectionRail({ active, onNavigate }: SectionRailProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const compact = useMaxWidth(theme.layout.railBreakpoint);

	return (
		<nav aria-label="Page overview" style={compact ? styles.strip : styles.rail}>
			{RAIL_ITEMS.map((item) => (
				<RailLink key={item.id} item={item} active={active === item.id} onNavigate={onNavigate} compact={compact} />
			))}
		</nav>
	);
}
