import { FaExternalLinkAlt, FaGithub, FaYoutube } from 'react-icons/fa';
import { SiNpm } from 'react-icons/si';
import type { IconType } from 'react-icons';
import { useTheme } from '../../theme/ThemeProvider';
import type { ProjectLink } from '../../types/portfolio';
import { Row } from '../ui/Row';
import { TextLink } from '../ui/TextLink';

const linkIcons: Record<ProjectLink['label'], IconType> = {
	GitHub: FaGithub,
	npm: SiNpm,
	YouTube: FaYoutube,
	Website: FaExternalLinkAlt,
};

type ProjectLinksProps = { links: ProjectLink[] };

export function ProjectLinks({ links }: ProjectLinksProps) {
	const theme = useTheme();

	return (
		<Row gap={theme.gap.content}>
			{links.map((link) => {
				const Icon = linkIcons[link.label];
				return (
					<TextLink key={link.label} href={link.url}>
						<Icon aria-hidden="true" />
						{link.label}
					</TextLink>
				);
			})}
		</Row>
	);
}
