import favicon from './assets/favicon.svg';

export { favicon };

// Marketing
export { default as Background } from './components/layout/Background.svelte';
export { default as Footer } from './components/layout/Footer.svelte';
export { default as Header } from './components/layout/Header.svelte';
export { default as Button } from './components/ui/Button.svelte';
export { default as Hero } from './sections/Hero.svelte';

// App shell
export { default as AppBottomNav } from './app/AppBottomNav.svelte';
export { default as AppHeader } from './app/AppHeader.svelte';
export { default as AppNav } from './app/AppNav.svelte';
export { default as AppNavDrawer } from './app/AppNavDrawer.svelte';
export { default as AppShell } from './app/AppShell.svelte';
export { default as AppSidebar } from './app/AppSidebar.svelte';
export { default as Onboarding } from './app/Onboarding.svelte';
export { default as ShortcutsDialog } from './app/ShortcutsDialog.svelte';
export { default as ThemeToggle } from './app/ThemeToggle.svelte';
export { appNavItems, bottomNavItems, isActivePath } from './app/navigation';
export type { AppNavItem } from './app/navigation';
export {
	createProgressStore,
	getProgressStore,
	setProgressStore,
	type ProgressStore
} from './app/progress.svelte';
export {
	initTheme,
	setThemeMode,
	theme,
	toggleThemeMode,
	type ThemeMode
} from './app/theme.svelte';

// App views
export { default as Celebration } from './views/Celebration.svelte';
export { default as Dashboard } from './views/Dashboard.svelte';
export { default as Docs } from './views/Docs.svelte';
export { default as NodeDetailsPanel } from './views/NodeDetailsPanel.svelte';
export { default as Profile } from './views/Profile.svelte';
export { default as RustLessonModal } from './views/RustLessonModal.svelte';
export { default as Settings } from './views/Settings.svelte';
export { default as SkillNode } from './views/SkillNode.svelte';
export { default as SkillTree } from './views/SkillTree.svelte';
export { default as Workspace } from './views/Workspace.svelte';

// Domain data
export {
	initialProgress,
	phases,
	skillNodes,
	type LessonConcept,
	type NodeStatus,
	type NodeType,
	type Phase,
	type RustLesson,
	type SkillNode as SkillNodeData,
	type UserProgress
} from './data/skillTreeData';
export {
	docCategories,
	parseDocContent,
	type DocArticle,
	type DocBlock,
	type DocCategory
} from './data/docs';

// Systems and types
export { footerParallax, scrollSystem } from './systems/scroll';
export type { ButtonSize, ButtonVariant, FooterLink, HeroAction, NavItem } from './types';
