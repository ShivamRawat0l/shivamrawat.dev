import type { IconType } from 'react-icons';
import { FaCode, FaMapMarkedAlt } from 'react-icons/fa';
import {
	SiCanvas,
	SiFirebase,
	SiGraphql,
	SiKotlin,
	SiNodedotjs,
	SiNpm,
	SiReact,
	SiSwift,
	SiTwilio,
	SiTypescript,
	SiXcode,
} from 'react-icons/si';

const iconMap: Record<string, IconType> = {
	'React Native': SiReact,
	'React.js': SiReact,
	Reanimated: SiReact,
	TypeScript: SiTypescript,
	'Node.js': SiNodedotjs,
	Swift: SiSwift,
	SwiftUI: SiSwift,
	UIKit: SiXcode,
	iOS: SiXcode,
	GraphQL: SiGraphql,
	SSE: SiNodedotjs,
	Maps: FaMapMarkedAlt,
	Notifications: SiFirebase,
	Firebase: SiFirebase,
	'Canvas API': SiCanvas,
	Kotlin: SiKotlin,
	npm: SiNpm,
	Twilio: SiTwilio,
};

export function getTechIcon(name: string): IconType {
	return iconMap[name] ?? FaCode;
}
