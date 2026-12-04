import type { Education, Experience, Project, SocialLink } from '../types/portfolio';

const CAREER_START = new Date('2021-08-01');

export const yearsOfExperience = Math.floor((Date.now() - CAREER_START.getTime()) / 31_557_600_000);

export const profile = {
	name: 'Shivam Rawat',
	nameHindi: 'शिवम रावत',
	role: 'Senior React Native Engineer',
	location: 'Dehradun, India',
	availability: 'Open to interesting mobile work',
	summary:
		'Mobile developer with 5+ years across cross-platform and native iOS. I build scalable mobile architectures, integrate complex third-party SDKs, and ship with React Native, SwiftUI, UIKit and TypeScript.',
	email: 'shivamrawat2806@gmail.com',
	phone: '+91 89792 90927',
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
		duration: 'June 2026 — Current',
	},
	{
		company: 'Grid Dynamics',
		role: 'Mobile Engineer',
		duration: 'Dec 2021 — April 2026',
	},
	{
		company: 'Mutual Mobile — A Grid Dynamics Company',
		role: 'React Native Intern',
		duration: 'Aug 2021 — Dec 2021',
	},
];

export const professionalProjects: Project[] = [
	{
		title: 'Asteride',
		description: 'Ride-hailing app — codebase rescue, a React Native version jump, and live ride tracking.',
		points: [
			'Refactored the whole code base and fixed the bugs caused by AI.',
			'Upgraded the React Native project to the latest version and migrated the old codebase with the help of AI.',
			'Added live tracking functionality to follow the user through an entire ride.',
			'Worked on the CarPlay and Android Auto integration so the app can be used straight from the car dashboard.',
		],
		stack: ['React Native', 'TypeScript', 'Maps'],
	},
	{
		title: 'Experian',
		description: 'Legacy iOS codebase rearchitected into a server-driven UI system.',
		points: [
			'Architected and refactored a legacy codebase into a Server Driven UI system using GraphQL.',
			'Implemented real-time data streaming via SSE (Server Sent Events), reducing latency for live content updates.',
			'Collaborated across cross-functional teams to bridge technical requirements with scalable product features.',
		],
		stack: ['Swift', 'GraphQL', 'SSE'],
	},
	{
		title: 'Mars Framework',
		description: 'ML-powered .xcframework for pet health image analysis, distributed via GitHub.',
		points: [
			'Architected an ML-powered .xcframework for pet health image analysis, distributed via GitHub with 90% code test coverage.',
			'Built a zero-dependency GraphQL client to keep the framework footprint light.',
			'Developed a Server Driven UI (SDUI) system to dynamically control complex survey flows, enabling realtime logic updates.',
		],
		stack: ['Swift', 'GraphQL', 'Testing'],
	},
	{
		title: 'CSC',
		description: 'UI/UX modernisation of a mature iOS codebase from UIKit to SwiftUI.',
		points: [
			'Led a UI/UX modernization, transitioning a mature iOS codebase from UIKit to SwiftUI with modern concurrency patterns.',
			'Bridged SwiftUI functional gaps by engineering custom UIKit components using UITextField.',
		],
		stack: ['SwiftUI', 'UIKit', 'iOS'],
	},
	{
		title: 'Mint Dentistry',
		description: 'Dental healthcare app with map-based clinic discovery and background geolocation.',
		points: [
			'Developed a React Native application for dental healthcare, integrating map-based superclusters for clinic discovery.',
			'Implemented persistent geolocation tracking via react-native-background-geolocation.',
			'Integrated the Urban Airship SDK for cross-platform push notification delivery and engagement tracking.',
			'Enhanced UX through fluid animations and custom-built location features, improving app retention and usability.',
		],
		stack: ['React Native', 'Maps', 'Notifications'],
	},
	{
		title: 'Ibble',
		description: 'Social app with fullstack messaging and video calling.',
		points: [
			'Developed fullstack messaging and video calling features using Twilio and the Agora SDK, prioritizing scalability.',
			'Built interactive messaging utilities, including read receipts and in-thread content sharing, to enhance communication transparency.',
		],
		stack: ['React Native', 'Twilio', 'Agora'],
	},
	{
		title: 'Delivery',
		description: 'Delivery platform, plus a published native bridge library and reusable bottom sheet.',
		points: [
			'Published a native library (npm) to bridge complex iOS/Android APIs for seamless consumption within React Native environments.',
			'Built a reusable Bottom Sheet, ensuring consistent UI/UX across different device screen sizes.',
		],
		stack: ['React Native', 'npm', 'Swift', 'Kotlin'],
		links: [{ label: 'npm', url: 'https://www.npmjs.com/package/react-native-kustomer-sdk-v2' }],
	},
	{
		title: 'Beyond delivery',
		description: 'Team-facing work that ran alongside the client projects.',
		points: [
			'Guided sprint planning through data-driven task estimation and scoping, improving team velocity and predictability.',
			'Streamlined design-to-dev handoffs by identifying technical blockers early in the mockup review phase.',
			'Conducted technical demos for clients, translating engineering progress into clear business value.',
			'Mentored team members through comprehensive code reviews and QA checks to ensure reliability and best practices.',
		],
		stack: ['Agile', 'Mentoring', 'SDLC'],
	},
];

export const personalProjects: Project[] = [
	{
		title: 'Paperlane',
		description: 'A high-performance notes application built from the ground up, featuring a custom Web Canvas rendering engine.',
		stack: ['React.js', 'Canvas API', 'TypeScript'],
		links: [{ label: 'Website', url: 'https://paperlane.dev' }],
	},
	{
		title: 'Native Menu',
		description: 'Open source React Native library that bridges native menu components, providing a high-performance UI experience.',
		stack: ['React Native', 'Swift', 'Kotlin', 'npm'],
		links: [{ label: 'npm', url: 'https://www.npmjs.com/package/@rn-elementary/menu' }],
	},
	{
		title: 'Loaders',
		description: 'Lightweight, high-performance React Native animation library optimized for 60FPS using the Reanimated API.',
		stack: ['React Native', 'Reanimated', 'npm'],
		links: [
			{ label: 'GitHub', url: 'https://github.com/ShivamRawat0l/react-native-loader-collection' },
			{ label: 'npm', url: 'https://www.npmjs.com/package/react-native-loader-collection' },
		],
	},
	{
		title: 'Speed Reader',
		description: 'Cross-platform ebook application in React Native, focused on reading algorithms and a minimalist UI/UX.',
		stack: ['React Native', 'Mobile UX'],
		links: [{ label: 'YouTube', url: 'https://www.youtube.com/watch?v=8m6WXvXmC_E' }],
	},
];

export const education: Education[] = [{ level: 'Bachelors, Computer Science', school: 'DIT University, Dehradun', year: '2017 — 2021' }];

export const skills = [
	'React Native',
	'Reanimated',
	'TypeScript',
	'Swift',
	'SwiftUI',
	'React.js',
	'Node.js',
	'GraphQL',
	'REST',
	'Redux',
	'MobX',
	'Zustand',
	'Expo',
	'Notifications',
	'CI/CD',
	'System Design',
	'Data Structures',
	'Algorithms',
	'AI Agents',
	'Twilio',
	'Appwrite',
	'RxDB',
	'Firebase',
	'Analytics',
];
