<script lang="ts">
	import { Check, Download, Info, Keyboard, RefreshCw, Upload } from '@lucide/svelte';
	import { getProgressStore } from '../app/progress.svelte';
	import { setThemeMode, theme } from '../app/theme.svelte';

	interface Props {
		onReset?: () => void;
	}

	const { onReset }: Props = $props();
	const progress = getProgressStore();

	let fileInput = $state<HTMLInputElement>();
	let message = $state<{ kind: 'success' | 'error'; text: string } | null>(null);

	const exportProgress = () => {
		const blob = new Blob([JSON.stringify(progress.items, null, 2)], {
			type: 'application/json'
		});
		const url = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = url;
		link.download = 'praxis-progress.json';
		link.click();
		URL.revokeObjectURL(url);
		message = { kind: 'success', text: 'Progress exported.' };
	};

	const importProgress = (event: Event) => {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;

		const reader = new FileReader();
		reader.onload = (loadEvent) => {
			try {
				const imported = JSON.parse(String(loadEvent.target?.result ?? ''));
				progress.replace(imported);
				message = { kind: 'success', text: 'Progress imported.' };
			} catch {
				message = { kind: 'error', text: 'That file is not a valid progress export.' };
			} finally {
				input.value = '';
			}
		};
		reader.onerror = () => {
			message = { kind: 'error', text: 'Could not read that file.' };
			input.value = '';
		};
		reader.readAsText(file);
	};

	const resetProgress = () => {
		if (
			!window.confirm(
				'Reset all progress? This clears completed skills and restarts onboarding. It cannot be undone.'
			)
		) {
			return;
		}

		progress.reset();
		onReset?.();
	};

	const shortcuts = [
		['Home', 'Ctrl / ⌘ + H'],
		['Dashboard', 'Ctrl / ⌘ + D'],
		['Skill tree', 'Ctrl / ⌘ + S'],
		['Profile', 'Ctrl / ⌘ + P'],
		['Shortcuts', '?'],
		['Close dialog', 'Esc']
	];
</script>

<div class="c-view c-settings">
	<header class="c-page-header">
		<div>
			<p class="c-eyebrow">Workspace controls</p>
			<h1>Settings</h1>
			<p class="c-page-header__lead">
				Adjust the interface and manage the progress data stored on this device.
			</p>
		</div>
	</header>

	{#if message}
		<p class="c-notice c-notice--{message.kind}" role="status">{message.text}</p>
	{/if}

	<div class="c-settings__grid">
		<div class="c-settings__main">
			<section class="c-card">
				<header class="c-card__header">
					<div>
						<p class="c-eyebrow">Appearance</p>
						<h2>Interface theme</h2>
					</div>
					<Info size={18} class="u-text-muted" aria-hidden="true" />
				</header>

				<p class="c-card__description">
					The theme follows the Praxis design tokens. Your choice is stored locally.
				</p>

				<div class="c-theme-options" role="group" aria-label="Interface theme">
					<button
						type="button"
						class="c-theme-option"
						class:is-selected={theme.mode === 'dark'}
						aria-pressed={theme.mode === 'dark'}
						onclick={() => setThemeMode('dark')}
					>
						<span class="c-theme-option__preview c-theme-option__preview--dark"></span>
						<span>
							<strong>Dark</strong>
							<small>Default low-light workspace</small>
						</span>
						{#if theme.mode === 'dark'}<Check size={17} aria-hidden="true" />{/if}
					</button>

					<button
						type="button"
						class="c-theme-option"
						class:is-selected={theme.mode === 'light'}
						aria-pressed={theme.mode === 'light'}
						onclick={() => setThemeMode('light')}
					>
						<span class="c-theme-option__preview c-theme-option__preview--light"></span>
						<span>
							<strong>Light</strong>
							<small>High-contrast daylight mode</small>
						</span>
						{#if theme.mode === 'light'}<Check size={17} aria-hidden="true" />{/if}
					</button>
				</div>
			</section>

			<section class="c-card">
				<header class="c-card__header">
					<div>
						<p class="c-eyebrow">Data</p>
						<h2>Progress management</h2>
					</div>
					<RefreshCw size={18} class="u-text-muted" aria-hidden="true" />
				</header>

				<p class="c-card__description">
					Praxis stores progress in this browser. Export a JSON snapshot to keep a backup or move
					your progress to another device.
				</p>

				<ul class="c-settings-actions">
					<li>
						<button type="button" class="c-settings-action" onclick={exportProgress}>
							<Download size={19} aria-hidden="true" />
							<span>
								<strong>Export progress</strong>
								<small>Download a JSON snapshot</small>
							</span>
						</button>
					</li>

					<li>
						<button type="button" class="c-settings-action" onclick={() => fileInput?.click()}>
							<Upload size={19} aria-hidden="true" />
							<span>
								<strong>Import progress</strong>
								<small>Restore from a JSON snapshot</small>
							</span>
						</button>
						<input
							bind:this={fileInput}
							class="u-visually-hidden"
							type="file"
							accept="application/json,.json"
							onchange={importProgress}
							tabindex="-1"
							aria-hidden="true"
						/>
					</li>

					<li>
						<button type="button" class="c-settings-action is-destructive" onclick={resetProgress}>
							<RefreshCw size={19} aria-hidden="true" />
							<span>
								<strong>Reset all progress</strong>
								<small>Clear skills and restart onboarding</small>
							</span>
						</button>
					</li>
				</ul>
			</section>

			<section class="c-card">
				<header class="c-card__header">
					<div>
						<p class="c-eyebrow">Reference</p>
						<h2>Keyboard shortcuts</h2>
					</div>
					<Keyboard size={18} class="u-text-muted" aria-hidden="true" />
				</header>

				<dl class="c-shortcut-list">
					{#each shortcuts as [action, keys] (action)}
						<div>
							<dt>{action}</dt>
							<dd><kbd>{keys}</kbd></dd>
						</div>
					{/each}
				</dl>
			</section>
		</div>

		<aside class="c-settings__side">
			<section class="c-card c-settings-summary">
				<p class="c-eyebrow">Snapshot</p>
				<h2>Current progress</h2>
				<p class="c-settings-summary__value">{progress.percent}%</p>
				<div
					class="c-meter"
					role="progressbar"
					aria-label="Overall curriculum progress"
					aria-valuenow={progress.percent}
					aria-valuemin={0}
					aria-valuemax={100}
				>
					<span class="c-meter__bar" style={`width: ${progress.percent}%`}></span>
				</div>
				<dl>
					<div>
						<dt>Completed</dt>
						<dd>{progress.completedCount}</dd>
					</div>
					<div>
						<dt>In progress</dt>
						<dd>{progress.inProgressCount}</dd>
					</div>
					<div>
						<dt>Total skills</dt>
						<dd>{progress.total}</dd>
					</div>
				</dl>
			</section>

			<section class="c-card c-about">
				<p class="c-eyebrow">About</p>
				<h2>Praxis</h2>
				<p>
					Version 1.0.0 — a phase-based programming curriculum that combines theory with practice.
				</p>
				<a class="c-text-link" href="/docs">Read the documentation</a>
			</section>
		</aside>
	</div>
</div>
