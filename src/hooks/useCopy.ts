import { useCallback, useEffect, useRef, useState } from 'react';

function copyWithHiddenTextareaForOlderBrowsers(text: string) {
	const hiddenTextarea = document.createElement('textarea');
	hiddenTextarea.value = text;
	hiddenTextarea.setAttribute('readonly', '');
	hiddenTextarea.style.position = 'fixed';
	hiddenTextarea.style.opacity = '0';
	document.body.append(hiddenTextarea);
	hiddenTextarea.select();
	document.execCommand('copy');
	hiddenTextarea.remove();
}

export function useCopy(showCopiedForMs = 1800) {
	const [copied, setCopied] = useState(false);
	const hideCopiedTimer = useRef<number | undefined>(undefined);

	useEffect(() => () => window.clearTimeout(hideCopiedTimer.current), []);

	const copy = useCallback(
		async (text: string) => {
			try {
				await navigator.clipboard.writeText(text);
			} catch {
				copyWithHiddenTextareaForOlderBrowsers(text);
			}
			setCopied(true);
			window.clearTimeout(hideCopiedTimer.current);
			hideCopiedTimer.current = window.setTimeout(() => setCopied(false), showCopiedForMs);
		},
		[showCopiedForMs],
	);

	return { copied, copy };
}
