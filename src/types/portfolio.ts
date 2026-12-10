export type ProjectLink = {
	label: 'GitHub' | 'npm' | 'YouTube' | 'Website' | 'App Store' | 'Play Store';
	url: string;
};

export type Experience = {
	company: string;
	role: string;
	duration: string;
	current?: boolean;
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

export type SkillGroup = {
	name: string;
	items: string[];
};
