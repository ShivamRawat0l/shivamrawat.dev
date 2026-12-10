import { useEffect, useState } from 'react';

export function useActiveSection(ids: string[]) {
	const [active, setActive] = useState(ids[0] ?? '');

	useEffect(() => {
		const elements = ids.map((id) => document.getElementById(id)).filter((element): element is HTMLElement => element !== null);
		if (!elements.length) return;

		const visible = new Set<string>();
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) visible.add(entry.target.id);
					else visible.delete(entry.target.id);
				});
				const next = ids.find((id) => visible.has(id));
				if (next) setActive(next);
			},
			{ rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5] },
		);

		elements.forEach((element) => observer.observe(element));
		return () => observer.disconnect();
	}, [ids]);

	return active;
}
