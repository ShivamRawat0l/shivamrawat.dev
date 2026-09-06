import { useCallback, useMemo } from 'react';
import type { CSSProperties } from 'react';
import { education, experiences, personalProjects, professionalProjects, skills, socialLinks } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useMaxWidth } from './hooks/useMediaQuery';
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

const mediumUrl = socialLinks.find((link) => link.label === 'Medium')?.url;

const createStyles = (theme: Theme) =>
	Object.freeze({
		shell: {
			display: 'flex',
			alignItems: 'flex-start',
			minHeight: '100dvh',
		} satisfies CSSProperties,
		column: (compact: boolean): CSSProperties => ({
			flex: 1,
			minWidth: 0,
			display: 'flex',
			justifyContent: 'center',
			paddingInline: theme.layout.gutter,
			paddingBottom: compact ? theme.gap.block + theme.gap.stack : 0,
		}),
		content: {
			width: '100%',
			maxWidth: theme.layout.maxWidth,
		} satisfies CSSProperties,
	});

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
		<div style={styles.shell}>
			<SkipLink targetId="main" />
			<ThemeButton />
			<SectionRail active={active} onNavigate={navigate} />

			<div style={styles.column(compact)}>
				<div style={styles.content}>
					<main id="main">
						<HeroSection links={socialLinks} />
						<SkillsStrip skills={skills} />
						<ExperienceSection items={experiences} />
						<ProjectsSection items={professionalProjects} />
						<PersonalProjectsSection items={personalProjects} />
						<BlogSection archiveUrl={mediumUrl} />
						<EducationSection items={education} />
					</main>

					<SiteFooter />
				</div>
			</div>
		</div>
	);
}
