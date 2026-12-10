import { useMemo } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { FiCheck, FiCopy } from 'react-icons/fi';
import { useCopy } from '../../hooks/useCopy';
import { focusRing, useInteraction } from '../../hooks/useInteraction';
import { useTheme } from '../../theme/ThemeProvider';
import type { Theme } from '../../theme/ThemeProvider';
import { styleSheet } from '../../theme/styleSheet';

type CopyTextProps = {
	textToCopy: string;
	visibleText?: ReactNode;
	leadingIcon?: ReactNode;
	screenReaderName: string;
};

export function CopyText({ textToCopy, visibleText = textToCopy, leadingIcon, screenReaderName }: CopyTextProps) {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const { active, focused, bind } = useInteraction();
	const { copied, copy } = useCopy();
	const CopyStatusIcon = copied ? FiCheck : FiCopy;

	return (
		<button
			type="button"
			onClick={() => copy(textToCopy)}
			title={`Copy ${screenReaderName}`}
			{...bind}
			style={styles.root(active, focused)}>
			{leadingIcon}
			{visibleText}
			<CopyStatusIcon aria-hidden="true" style={styles.copyStatusIcon(copied)} />
			<span role="status" style={styles.screenReaderOnly}>
				{copied ? `Copied ${screenReaderName}` : ''}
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
		copyStatusIcon: (copied: boolean): CSSProperties => ({
			width: 14,
			height: 14,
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
	});
