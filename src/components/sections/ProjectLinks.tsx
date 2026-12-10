import { FaApple, FaExternalLinkAlt, FaGithub, FaGooglePlay, FaYoutube } from 'react-icons/fa';
import { SiNpm } from 'react-icons/si';
import type { IconType } from 'react-icons';
import { useTheme } from '../../theme/ThemeProvider';
import type { ProjectLink } from '../../types/portfolio';
import { Button } from '../ui/Button';

export const linkIcons: Record<ProjectLink['label'], { icon: IconType; color?: string }> = {
	GitHub: { icon: FaGithub },
	npm: { icon: SiNpm, color: '#cb3837' },
	YouTube: { icon: FaYoutube, color: '#ff3d3d' },
	Website: { icon: FaExternalLinkAlt },
	'App Store': { icon: FaApple },
	'Play Store': { icon: FaGooglePlay, color: '#34a853' },
};

type ProjectLinksProps = { links: ProjectLink[] };

export function ProjectLinks({ links }: ProjectLinksProps) {
	const theme = useTheme();

	return (
		<div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
			{links.map((link) => {
				const { icon: Icon, color } = linkIcons[link.label];
				const tint = color ?? (link.label === 'Website' ? theme.color.accent : undefined);
				return (
					<Button key={link.url} as="a" size="sm" href={link.url} target="_blank" rel="noreferrer">
						<Icon aria-hidden="true" color={tint} />
						{link.label}
					</Button>
				);
			})}
		</div>
	);
}
