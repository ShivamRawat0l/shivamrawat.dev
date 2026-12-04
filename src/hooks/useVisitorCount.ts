import { useEffect, useState } from 'react';

// Free hosted counter (https://abacus.jasoncameron.dev). `hit` adds one and
// returns the new total, `get` only reads it.
const COUNTER_URL = 'https://abacus.jasoncameron.dev';
const NAMESPACE = 'shivamrawat.dev';
const KEY = 'visits';
const SEEN_KEY = 'visitor-counted';

// A browser is counted once: the flag lives in localStorage, so reloads and
// later visits from the same browser only read the total, while a private
// window or another browser starts with empty storage and counts again.
function alreadyCounted() {
	try {
		return localStorage.getItem(SEEN_KEY) === '1';
	} catch {
		return false;
	}
}

function markCounted() {
	try {
		localStorage.setItem(SEEN_KEY, '1');
	} catch {
		/* storage blocked: the visit still counts, just not remembered */
	}
}

// Shared across mounts so React StrictMode's double effect run in dev can't hit twice.
let request: Promise<number | null> | null = null;

function fetchCount() {
	if (request) return request;
	const action = alreadyCounted() ? 'get' : 'hit';
	request = fetch(`${COUNTER_URL}/${action}/${NAMESPACE}/${KEY}`)
		.then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
		.then((data: { value?: number }) => {
			if (typeof data.value !== 'number') return null;
			if (action === 'hit') markCounted();
			return data.value;
		})
		.catch(() => null);
	return request;
}

export function useVisitorCount() {
	const [count, setCount] = useState<number | null>(null);

	useEffect(() => {
		let live = true;
		fetchCount().then((value) => {
			if (live) setCount(value);
		});
		return () => {
			live = false;
		};
	}, []);

	return count;
}
