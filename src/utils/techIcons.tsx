import type { IconType } from 'react-icons';
import { FaCode, FaMapMarkedAlt } from 'react-icons/fa';
import {
	SiAndroidauto,
	SiCanvas,
	SiExpo,
	SiFirebase,
	SiGraphql,
	SiKotlin,
	SiMongodb,
	SiNodedotjs,
	SiNpm,
	SiPostgresql,
	SiRazorpay,
	SiSentry,
	SiReact,
	SiSwift,
	SiTwilio,
	SiTypescript,
} from 'react-icons/si';

// react-icons has no CarPlay mark, so this draws it: a rounded square holding a play triangle.
const CarPlayIcon: IconType = ({ size = '1em', color, style, ...rest }) => (
	<svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" style={{ color, ...style }} {...rest}>
		<path d="M6 1h12a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V6a5 5 0 0 1 5-5Zm3.5 5.9v10.2a.9.9 0 0 0 1.37.77l8.2-5.1a.9.9 0 0 0 0-1.54l-8.2-5.1a.9.9 0 0 0-1.37.77Z" />
	</svg>
);

// Airship's mark, taken from the logo on airship.com (react-icons doesn't include it).
const AirshipIcon: IconType = ({ size = '1em', color, style, ...rest }) => (
	<svg viewBox="0 -5.15 33.4 33.4" width={size} height={size} fill="currentColor" style={{ color, ...style }} {...rest}>
		<path d="M16.6359 0L0 16.9509L5.91486 22.9778L5.95855 23.0223C8.55279 19.956 12.3923 18.0139 16.6741 18.0139C19.0827 18.0139 21.3547 18.6316 23.3372 19.7112C23.7796 19.9505 24.2056 20.2176 24.6152 20.5014C24.8227 20.6461 25.0248 20.7908 25.2214 20.9466C26.0134 21.5588 26.7398 22.2544 27.3897 23.0223L33.3045 16.9955L31.2291 14.8808L16.6359 0ZM16.6577 6.9451C17.5862 6.9451 18.3344 7.7075 18.3344 8.65355C18.3344 9.5996 17.5862 10.362 16.6577 10.362C15.7293 10.362 14.981 9.5996 14.981 8.65355C14.981 7.7075 15.7293 6.9451 16.6577 6.9451ZM27.4224 21.0802C26.9855 20.6517 26.5213 20.2399 26.0352 19.867C25.8167 19.7 25.5983 19.5387 25.3744 19.3828C24.9211 19.0712 24.4514 18.7818 23.9762 18.5203C21.7479 17.3071 19.2247 16.6616 16.685 16.6616C14.697 16.6616 12.7527 17.0511 10.9449 17.7857C14.5386 15.1201 18.9625 13.534 23.7523 13.534C25.4126 13.534 27.0238 13.7233 28.5748 14.0794L30.3007 15.8379L31.4367 16.9955L27.4279 21.0802H27.4224Z" />
	</svg>
);

const iconMap: Record<string, IconType> = {
	'React Native': SiReact,
	'React.js': SiReact,
	Reanimated: SiReact,
	TypeScript: SiTypescript,
	'Node.js': SiNodedotjs,
	Swift: SiSwift,
	SwiftUI: SiSwift,
	UIKit: SiSwift,
	iOS: SiSwift,
	GraphQL: SiGraphql,
	SSE: SiNodedotjs,
	Maps: FaMapMarkedAlt,
	Notifications: SiFirebase,
	Firebase: SiFirebase,
	'Canvas API': SiCanvas,
	Kotlin: SiKotlin,
	npm: SiNpm,
	Twilio: SiTwilio,
	Expo: SiExpo,
	MongoDB: SiMongodb,
	PostgreSQL: SiPostgresql,
	Razorpay: SiRazorpay,
	Sentry: SiSentry,
	'Urban Airship': AirshipIcon,
	CarPlay: CarPlayIcon,
	'Android Auto': SiAndroidauto,
};

export function getTechIcon(name: string): IconType {
	return iconMap[name] ?? FaCode;
}
