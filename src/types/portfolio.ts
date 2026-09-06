export type ProjectLink = {
	label: 'GitHub' | 'npm' | 'YouTube' | 'Website';
	url: string;
};

export type Experience = {
	company: string;
	role: string;
	duration: string;
};

export type Project = {
	title: string;
	description: string;
	points?: string[];
	stack: string[];
	links?: ProjectLink[];
};

export type Education = {
	level: string;
	school: string;
	year: string;
};

export type SocialLink = {
	label: string;
	url: string;
};
