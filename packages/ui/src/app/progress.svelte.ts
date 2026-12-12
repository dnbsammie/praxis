import { getContext, setContext } from 'svelte';
import { SvelteDate } from 'svelte/reactivity';
import {
	initialProgress,
	skillNodes,
	type NodeStatus,
	type UserProgress
} from '../data/skillTreeData';

const PROGRESS_KEY = Symbol('praxis-progress');
const ONBOARDED_KEY = 'praxis_onboarded';
const PROGRESS_STORAGE_KEY = 'praxis_progress';

export interface ProgressStore {
	readonly items: UserProgress[];
	readonly total: number;
	readonly completedCount: number;
	readonly masteredCount: number;
	readonly inProgressCount: number;
	readonly percent: number;
	readonly onboarded: boolean;
	statusFor(nodeId: string): NodeStatus;
	update(nodeId: string, status: NodeStatus): void;
	complete(nodeId: string): void;
	completeOnboarding(items: UserProgress[]): void;
	replace(items: unknown): void;
	reset(): void;
	load(): void;
}

function freshProgress(): UserProgress[] {
	return initialProgress.map((item) => ({ ...item }));
}

function emptyProgress(nodeId: string): UserProgress {
	const node = skillNodes.find((candidate) => candidate.id === nodeId);
	return {
		nodeId,
		status: node && node.dependencies.length === 0 ? 'available' : 'locked',
		progress: 0
	};
}

function normalizeProgress(input: unknown): UserProgress[] {
	const byId: Record<string, UserProgress> = {};

	if (Array.isArray(input)) {
		for (const raw of input) {
			if (!raw || typeof raw !== 'object') continue;
			const candidate = raw as Partial<UserProgress>;
			if (typeof candidate.nodeId !== 'string') continue;

			const status: NodeStatus =
				candidate.status === 'available' ||
				candidate.status === 'in-progress' ||
				candidate.status === 'completed' ||
				candidate.status === 'mastered' ||
				candidate.status === 'locked'
					? candidate.status
					: 'locked';

			byId[candidate.nodeId] = {
				nodeId: candidate.nodeId,
				status,
				progress: typeof candidate.progress === 'number' ? candidate.progress : 0,
				completedAt: typeof candidate.completedAt === 'string' ? candidate.completedAt : undefined
			};
		}
	}

	return skillNodes.map((node) => {
		const saved = byId[node.id];
		return saved ? { ...saved, nodeId: node.id } : emptyProgress(node.id);
	});
}

export function createProgressStore(): ProgressStore {
	let items = $state<UserProgress[]>(freshProgress());
	let onboarded = $state(false);
	const total = skillNodes.length;

	const persistProgress = () => {
		if (typeof localStorage === 'undefined') return;
		localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(items));
	};

	const persistOnboarded = (value: boolean) => {
		if (typeof localStorage === 'undefined') return;
		if (value) {
			localStorage.setItem(ONBOARDED_KEY, 'true');
		} else {
			localStorage.removeItem(ONBOARDED_KEY);
		}
	};

	const update = (nodeId: string, status: NodeStatus) => {
		items = items.map((item) =>
			item.nodeId === nodeId
				? {
						...item,
						status,
						progress: status === 'completed' || status === 'mastered' ? 100 : item.progress,
						completedAt:
							status === 'completed' || status === 'mastered'
								? (item.completedAt ?? new SvelteDate().toISOString())
								: item.completedAt
					}
				: item
		);

		if (status === 'completed' || status === 'mastered') {
			const unlocked = items.map((item) => ({ ...item }));

			for (const node of skillNodes) {
				const progress = unlocked.find((item) => item.nodeId === node.id);
				if (!progress || progress.status !== 'locked') continue;

				const dependenciesMet = node.dependencies.every((dependencyId) => {
					const dependency = unlocked.find((item) => item.nodeId === dependencyId);
					return dependency?.status === 'completed' || dependency?.status === 'mastered';
				});

				if (dependenciesMet) progress.status = 'available';
			}

			items = unlocked;
		}

		persistProgress();
	};

	return {
		get items() {
			return items;
		},
		total,
		get completedCount() {
			return items.filter((item) => item.status === 'completed' || item.status === 'mastered')
				.length;
		},
		get masteredCount() {
			return items.filter((item) => item.status === 'mastered').length;
		},
		get inProgressCount() {
			return items.filter((item) => item.status === 'in-progress').length;
		},
		get percent() {
			const completed = items.filter(
				(item) => item.status === 'completed' || item.status === 'mastered'
			).length;
			return Math.round((completed / total) * 100);
		},
		get onboarded() {
			return onboarded;
		},
		statusFor(nodeId: string) {
			return items.find((item) => item.nodeId === nodeId)?.status ?? 'locked';
		},
		update,
		complete(nodeId: string) {
			update(nodeId, 'completed');
		},
		completeOnboarding(nextItems: UserProgress[]) {
			items = normalizeProgress(nextItems);
			onboarded = true;
			persistOnboarded(true);
			persistProgress();
		},
		replace(input: unknown) {
			items = normalizeProgress(input);
			onboarded = true;
			persistOnboarded(true);
			persistProgress();
		},
		reset() {
			items = freshProgress();
			onboarded = false;
			if (typeof localStorage !== 'undefined') {
				localStorage.removeItem(PROGRESS_STORAGE_KEY);
				localStorage.removeItem(ONBOARDED_KEY);
			}
		},
		load() {
			if (typeof localStorage === 'undefined') return;

			const savedOnboarded = localStorage.getItem(ONBOARDED_KEY) === 'true';
			const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);

			if (saved) {
				try {
					items = normalizeProgress(JSON.parse(saved));
				} catch {
					items = freshProgress();
				}
			}

			onboarded = savedOnboarded;
			if (savedOnboarded && !saved) persistProgress();
		}
	};
}

export function setProgressStore(store: ProgressStore): void {
	setContext(PROGRESS_KEY, store);
}

export function getProgressStore(): ProgressStore {
	const store = getContext<ProgressStore | undefined>(PROGRESS_KEY);

	if (!store) {
		throw new Error('Progress store missing. Wrap the app in the progress provider.');
	}

	return store;
}
