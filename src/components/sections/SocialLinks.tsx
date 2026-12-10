import { FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import type { IconType } from 'react-icons';
import type { SocialLink } from '../../types/portfolio';
import { IconLink } from '../ui/IconLink';

const iconMap: Record<string, IconType> = {
	GitHub: FaGithub,
	LinkedIn: FaLinkedin,
	LeetCode: SiLeetcode,
	Medium: FaMedium,
};

type SocialLinksProps = { links: SocialLink[] };

export function SocialLinks({ links }: SocialLinksProps) {
	return (
		<>
			{links
				.filter((link) => iconMap[link.label])
				.map((link) => {
					const Icon = iconMap[link.label];
					return <IconLink key={link.label} href={link.url} label={link.label} icon={<Icon aria-hidden="true" />} />;
				})}
		</>
	);
}
