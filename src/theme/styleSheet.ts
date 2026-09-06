import type { CSSProperties } from 'react';

type StyleValue = CSSProperties | ((...args: never[]) => CSSProperties);

export function styleSheet<T extends Record<string, StyleValue>>(styles: T): Readonly<T> {
	return Object.freeze(styles);
}
