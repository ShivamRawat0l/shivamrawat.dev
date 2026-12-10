import type { Education, Experience, Project, SkillGroup, SocialLink } from '../types/portfolio';

const CAREER_START = new Date('2021-08-01');

export const yearsOfExperience = Math.floor((Date.now() - CAREER_START.getTime()) / 31_557_600_000);

export const profile = {
	name: 'Shivam Rawat',
	nameHindi: 'शिवम रावत',
	role: 'Senior React Native Engineer',
	location: 'Dehradun, India',
	availability: 'Open to work',
	summary:
		"I've been building mobile apps for over 5 years, mostly in React Native and native iOS. I like the hard parts: app architecture, tricky third-party SDKs, and getting React Native, SwiftUI and UIKit to work well together.",
	email: 'shivamrawat2806@gmail.com',
	phone: '+918979290927',
	github: 'https://github.com/ShivamRawat0l/',
	githubHandle: 'ShivamRawat0l',
	resume: 'Resume.pdf',
};

export const socialLinks: SocialLink[] = [
	{ label: 'GitHub', url: 'https://github.com/ShivamRawat0l/' },
	{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/shivam-rawat-b58975173/' },
	{ label: 'LeetCode', url: 'https://leetcode.com/u/shivamrawat0l/' },
	{ label: 'Medium', url: 'https://medium.com/@shivamrawat_756' },
	{ label: 'Email', url: 'mailto:shivamrawat2806@gmail.com' },
];

export const experiences: Experience[] = [
	{
		company: 'Asteride',
		role: 'Senior React Native Engineer',
		duration: 'Jun 2026 to Present',
		current: true,
	},
	{
		company: 'Grid Dynamics',
		role: 'Mobile Engineer',
		duration: 'Dec 2021 to Apr 2026',
	},
	{
		company: 'Mutual Mobile (a Grid Dynamics company)',
		role: 'React Native Intern',
		duration: 'Aug 2021 to Dec 2021',
	},
];

export const professionalProjects: Project[] = [
	{
		title: 'Asteride',
		description: 'An app for motorcycle riders. I cleaned up the codebase, upgraded React Native and added live ride tracking.',
		points: [
			'Went through the whole codebase, refactored it and fixed the bugs that AI generated code had left behind.',
			'Upgraded the app to the latest React Native version and used AI to help move the old code over.',
			'Built live tracking so riders can follow a ride from start to finish.',
			'Worked on the CarPlay and Android Auto integration so riders can use the app right from their car dashboard.',
		],
		stack: ['React Native', 'TypeScript', 'Maps'],
		links: [
			{ label: 'App Store', url: 'https://apps.apple.com/app/asteride/id1527740977' },
			{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.asteride' },
		],
	},
	{
		title: 'Experian',
		description: 'Turned an old iOS codebase into a server driven UI system.',
		points: [
			'Rebuilt a legacy codebase around a server driven UI, powered by GraphQL.',
			'Added live updates with Server Sent Events, so new content shows up without delay.',
			'Worked closely with product, design and backend teams to turn requirements into features that scale.',
		],
		stack: ['Swift', 'GraphQL', 'SSE'],
	},
	{
		title: 'Mars Framework',
		description: 'An iOS framework that uses machine learning to check pet health from photos.',
		points: [
			'Designed and built the .xcframework, with 90% test coverage.',
			'Wrote a small GraphQL client with no dependencies to keep the framework light.',
			'Built a server driven UI for the survey flows, so the logic can change without an app update.',
		],
		stack: ['Swift', 'GraphQL', 'Testing'],
	},
	{
		title: 'CSC',
		description: 'Moved a mature iOS app from UIKit to SwiftUI.',
		points: [
			'Led the move to SwiftUI and brought in modern Swift concurrency.',
			"Built custom UIKit components on top of UITextField where SwiftUI couldn't do the job yet.",
		],
		stack: ['SwiftUI', 'UIKit', 'iOS'],
	},
	{
		title: 'Mint Dentistry',
		description: 'A dental care app for finding nearby clinics on a map.',
		points: [
			'Built map clustering so hundreds of clinics stay easy to browse.',
			'Added background location tracking with react-native-background-geolocation.',
			'Set up the Urban Airship SDK for push notifications and engagement tracking on both platforms.',
			'Made the app nicer to use with smooth animations and custom location features.',
		],
		stack: ['React Native', 'Maps', 'Notifications'],
	},
	{
		title: 'Ibble',
		description: 'A social app with chat and video calls.',
		points: [
			'Built messaging and video calling with Twilio and Agora, designed to handle growth.',
			'Added read receipts and sharing content inside a conversation.',
		],
		stack: ['React Native', 'Twilio', 'Agora'],
	},
	{
		title: 'Delivery',
		description: 'A delivery app. Along the way I published a native bridge library and built a reusable bottom sheet.',
		points: [
			'Published an npm library that brings native iOS and Android SDK features into React Native.',
			'Built a bottom sheet that looks and behaves the same on every screen size.',
		],
		stack: ['React Native', 'npm', 'Swift', 'Kotlin'],
		links: [{ label: 'npm', url: 'https://www.npmjs.com/package/react-native-kustomer-sdk-v2' }],
	},
	{
		title: 'Other Responsibilities',
		description: 'Things I did for the team alongside the project work.',
		points: [
			'Helped plan sprints and estimate work, which made our timelines more reliable.',
			'Reviewed designs early to catch technical problems before development started.',
			'Gave demos to clients and explained progress in terms that mattered to them.',
			'Mentored teammates through code reviews and QA checks.',
		],
		stack: ['Agile', 'Mentoring', 'SDLC'],
	},
];

export const personalProjects: Project[] = [
	{
		title: 'Paperlane',
		description: 'A fast notes app I built from scratch, with my own rendering engine on top of the Web Canvas.',
		stack: ['React.js', 'Canvas API', 'TypeScript'],
		links: [{ label: 'Website', url: 'https://paperlane.dev' }],
	},
	{
		title: 'Native Menu',
		description: 'An open source React Native library that gives you the real native menus on iOS and Android.',
		stack: ['React Native', 'Swift', 'Kotlin', 'npm'],
		links: [{ label: 'npm', url: 'https://www.npmjs.com/package/@rn-elementary/menu' }],
	},
	{
		title: 'Loaders',
		description: 'A small collection of React Native loading animations, built with Reanimated to run at 60 FPS.',
		stack: ['React Native', 'Reanimated', 'npm'],
		links: [
			{ label: 'GitHub', url: 'https://github.com/ShivamRawat0l/react-native-loader-collection' },
			{ label: 'npm', url: 'https://www.npmjs.com/package/react-native-loader-collection' },
		],
	},
	{
		title: 'Speed Reader',
		description: 'An ebook reader for iOS and Android that helps you read faster, with a simple, clean UI.',
		stack: ['React Native', 'Mobile UX'],
		links: [{ label: 'YouTube', url: 'https://www.youtube.com/watch?v=8m6WXvXmC_E' }],
	},
];

export const education: Education[] = [{ level: "Bachelor's, Computer Science", school: 'DIT University, Dehradun', year: '2017 to 2021' }];

export const skillGroups: SkillGroup[] = [
	{ name: 'Mobile', items: ['React Native', 'Reanimated', 'Expo', 'Swift', 'SwiftUI', 'CarPlay', 'Android Auto', 'Notifications'] },
	{ name: 'Web & APIs', items: ['TypeScript', 'React.js', 'Node.js', 'GraphQL', 'REST'] },
	{ name: 'Database', items: ['MongoDB', 'PostgreSQL'] },
	{ name: 'State', items: ['Redux', 'MobX', 'Zustand'] },
	{ name: 'Services', items: ['Firebase', 'Appwrite', 'Twilio', 'Razorpay', 'Urban Airship', 'Sentry', 'RxDB', 'Analytics'] },
	{ name: 'Practice', items: ['System Design', 'Data Structures', 'Algorithms', 'CI/CD', 'AI Agents'] },
];
