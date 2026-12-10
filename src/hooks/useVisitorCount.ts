import { useEffect, useState } from 'react';

const COUNTER_URL = 'https://abacus.jasoncameron.dev';
const NAMESPACE = 'shivamrawat.dev';
const KEY = 'visits';
const COUNTED_KEY = 'visitor-counted';

function isCounted() {
	try {
		return localStorage.getItem(COUNTED_KEY) === '1';
	} catch {
		return false;
	}
}

function markCounted() {
	try {
		localStorage.setItem(COUNTED_KEY, '1');
	} catch {
		return;
	}
}

let sharedRequest: Promise<number | null> | null = null;

function fetchCount() {
	if (sharedRequest) return sharedRequest;

	const isNewVisitor = !isCounted();
	const action = isNewVisitor ? 'hit' : 'get';

	sharedRequest = fetch(`${COUNTER_URL}/${action}/${NAMESPACE}/${KEY}`)
		.then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
		.then((data: { value?: number }) => {
			if (typeof data.value !== 'number') return null;
			if (isNewVisitor) markCounted();
			return data.value;
		})
		.catch(() => null);

	return sharedRequest;
}

export function useVisitorCount() {
	const [count, setCount] = useState<number | null>(null);

	useEffect(() => {
		let mounted = true;
		fetchCount().then((value) => {
			if (mounted) setCount(value);
		});
		return () => {
			mounted = false;
		};
	}, []);

	return count;
}
