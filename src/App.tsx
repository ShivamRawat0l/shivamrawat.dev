import { useCallback, useMemo } from 'react';
import type { CSSProperties } from 'react';
import { education, experiences, personalProjects, professionalProjects, skillGroups, socialLinks } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useMaxWidth } from './hooks/useMediaQuery';
import { BackToTop } from './components/layout/BackToTop';
import { RAIL_IDS } from './components/layout/railItems';
import { SectionRail } from './components/layout/SectionRail';
import { SiteFooter } from './components/layout/SiteFooter';
import { SkipLink } from './components/layout/SkipLink';
import { ThemeButton } from './components/layout/ThemeButton';
import { BlogSection } from './components/sections/BlogSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { PersonalProjectsSection } from './components/sections/PersonalProjectsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsStrip } from './components/sections/SkillsStrip';
import { useTheme } from './theme/ThemeProvider';
import type { Theme } from './theme/ThemeProvider';
import { styleSheet } from './theme/styleSheet';

const mediumUrl = socialLinks.find((link) => link.label === 'Medium')?.url;

export function App() {
	const theme = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);
	const compact = useMaxWidth(theme.layout.railBreakpoint);
	const active = useActiveSection(RAIL_IDS);

	const navigate = useCallback((id: string) => {
		const target = document.getElementById(id);
		if (!target) return;
		const top = target.getBoundingClientRect().top + window.scrollY - 24;
		window.scrollTo({ top: id === 'top' ? 0 : top, behavior: 'smooth' });
		history.replaceState(null, '', `#${id}`);
	}, []);

	return (
		<div style={styles.page(compact)}>
			<SkipLink targetId="main" />
			<ThemeButton />
			<BackToTop />

			<div style={styles.shell}>
				<SectionRail active={active} onNavigate={navigate} />

				<main id="main" style={styles.main}>
					<HeroSection links={socialLinks} />
					<SkillsStrip groups={skillGroups} />
					<ExperienceSection items={experiences} />
					<ProjectsSection items={professionalProjects} />
					<PersonalProjectsSection items={personalProjects} />
					<BlogSection archiveUrl={mediumUrl} />
					<EducationSection items={education} />
				</main>
			</div>

			<SiteFooter />
		</div>
	);
}

const createStyles = (theme: Theme) =>
	styleSheet({
		// On small screens the rail turns into a fixed strip at the bottom, so leave room for it.
		page: (compact: boolean): CSSProperties => ({
			minHeight: '100dvh',
			paddingBottom: compact ? theme.gap.block + theme.gap.stack : 0,
		}),
		// Rail and content share one centred container, as in the design.
		shell: {
			maxWidth: theme.layout.shellWidth,
			margin: '0 auto',
			boxSizing: 'border-box',
			padding: `56px ${theme.layout.gutter} 0`,
			display: 'flex',
			alignItems: 'flex-start',
			gap: theme.layout.railGap,
		},
		main: {
			flex: 1,
			minWidth: 0,
			maxWidth: theme.layout.maxWidth,
		},
	});
