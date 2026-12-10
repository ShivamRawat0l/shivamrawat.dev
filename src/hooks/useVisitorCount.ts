import { useEffect, useState } from 'react';

const ABACUS_COUNTER_URL = 'https://abacus.jasoncameron.dev';
const COUNTER_NAMESPACE = 'shivamrawat.dev';
const COUNTER_NAME = 'visits';
const THIS_BROWSER_COUNTED_STORAGE_KEY = 'visitor-counted';

type AbacusAction = 'hit' | 'get';

function isThisBrowserAlreadyCounted() {
	try {
		return localStorage.getItem(THIS_BROWSER_COUNTED_STORAGE_KEY) === '1';
	} catch {
		return false;
	}
}

function rememberThisBrowserAsCounted() {
	try {
		localStorage.setItem(THIS_BROWSER_COUNTED_STORAGE_KEY, '1');
	} catch {
		return;
	}
}

let countRequestSharedAcrossStrictModeMounts: Promise<number | null> | null = null;

function fetchVisitorCountOncePerPageLoad() {
	if (countRequestSharedAcrossStrictModeMounts) return countRequestSharedAcrossStrictModeMounts;

	const shouldCountThisVisit = !isThisBrowserAlreadyCounted();
	const incrementOrReadOnly: AbacusAction = shouldCountThisVisit ? 'hit' : 'get';

	countRequestSharedAcrossStrictModeMounts = fetch(`${ABACUS_COUNTER_URL}/${incrementOrReadOnly}/${COUNTER_NAMESPACE}/${COUNTER_NAME}`)
		.then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
		.then((body: { value?: number }) => {
			if (typeof body.value !== 'number') return null;
			if (shouldCountThisVisit) rememberThisBrowserAsCounted();
			return body.value;
		})
		.catch(() => null);

	return countRequestSharedAcrossStrictModeMounts;
}

export function useVisitorCount() {
	const [count, setCount] = useState<number | null>(null);

	useEffect(() => {
		let isStillMounted = true;
		fetchVisitorCountOncePerPageLoad().then((visitorCount) => {
			if (isStillMounted) setCount(visitorCount);
		});
		return () => {
			isStillMounted = false;
		};
	}, []);

	return count;
}
