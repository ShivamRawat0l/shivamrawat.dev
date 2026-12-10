import { useMemo } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { FiCheck, FiCopy } from 'react-icons/fi';
import { useCopy } from '../../hooks/useCopy';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type CopyTextProps = {
	/** What lands on the clipboard. */
	value: string;
	/** What the reader sees; defaults to the value. */
	children?: ReactNode;
	/** Leading icon, e.g. an envelope. */
	icon?: ReactNode;
	/** What is being copied, for screen readers ("email address"). */
	label: string;
};

/** Link-styled button that copies its value and swaps the copy icon for a tick. */
export function CopyText({ value, children, icon, label }: CopyTextProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { active, focused, bind } = useInteraction();
	const { copied, copy } = useCopy();
	const Status = copied ? FiCheck : FiCopy;

	return (
		<button type="button" onClick={() => copy(value)} title={`Copy ${label}`} {...bind} style={styles.root(active, focused)}>
			{icon}
			{children ?? value}
			<Status aria-hidden="true" style={styles.status(copied)} />
			<span role="status" style={styles.srOnly}>
				{copied ? `Copied ${label}` : ''}
			</span>
		</button>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		root: (active: boolean, focused: boolean): CSSProperties => ({
			alignSelf: 'flex-start',
			display: 'inline-flex',
			alignItems: 'center',
			gap: 10,
			padding: 0,
			border: 0,
			background: 'none',
			cursor: 'pointer',
			fontFamily: 'inherit',
			fontSize: theme.fontSize.control,
			fontWeight: theme.font.medium,
			lineHeight: 1.7,
			color: active ? theme.color.linkHover : theme.color.link,
			transition: `color ${theme.transition.fast}`,
			...focusRing(focused, theme.color.accent),
		}),
		status: (copied: boolean): CSSProperties => ({
			width: 14,
			height: 14,
			color: copied ? theme.color.accent : theme.color.textMuted,
		}),
		srOnly: {
			position: 'absolute',
			width: 1,
			height: 1,
			overflow: 'hidden',
			clip: 'rect(0 0 0 0)',
			whiteSpace: 'nowrap',
		},
	});
