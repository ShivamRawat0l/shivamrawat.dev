export type RailItem = { id: string; label: string };

export const RAIL_ITEMS: RailItem[] = [
	{ id: 'top', label: 'Intro' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'work', label: 'Client work' },
	{ id: 'projects', label: 'Side projects' },
	{ id: 'writing', label: 'Writing' },
	{ id: 'about', label: 'Education' },
];

export const RAIL_IDS = RAIL_ITEMS.map((item) => item.id);
