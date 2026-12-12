export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'praxis_mode';

let mode = $state<ThemeMode>('dark');

function applyMode(nextMode: ThemeMode) {
	if (typeof document === 'undefined') return;

	const root = document.documentElement;
	root.dataset.theme = 'default';
	root.dataset.mode = nextMode;
}

export const theme = {
	get mode() {
		return mode;
	}
};

export function setThemeMode(nextMode: ThemeMode): void {
	mode = nextMode;
	applyMode(nextMode);
	if (typeof localStorage !== 'undefined') {
		localStorage.setItem(STORAGE_KEY, nextMode);
	}
}

export function toggleThemeMode(): void {
	setThemeMode(mode === 'dark' ? 'light' : 'dark');
}

export function initTheme(): void {
	if (typeof window === 'undefined') return;

	const saved = window.localStorage.getItem(STORAGE_KEY);
	const initial: ThemeMode = saved === 'light' || saved === 'dark' ? saved : 'dark';
	mode = initial;
	applyMode(initial);
}
