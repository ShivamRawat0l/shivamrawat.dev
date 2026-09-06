import { useCallback, useMemo, useState } from 'react';
import type { FocusEvent } from 'react';

export function useInteraction() {
	const [hovered, setHovered] = useState(false);
	const [focused, setFocused] = useState(false);

	const onFocus = useCallback((event: FocusEvent<HTMLElement>) => {
		setFocused(event.target.matches?.(':focus-visible') ?? true);
	}, []);

	const bind = useMemo(
		() => ({
			onMouseEnter: () => setHovered(true),
			onMouseLeave: () => setHovered(false),
			onFocus,
			onBlur: () => setFocused(false),
		}),
		[onFocus],
	);

	return { hovered, focused, active: hovered || focused, bind };
}

export function focusRing(focused: boolean, color: string) {
	return focused ? { outline: `2px solid ${color}`, outlineOffset: 3 } : { outline: 'none' };
}
