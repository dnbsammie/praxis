<script lang="ts">
	import { ArrowRight, Award, Clock, Map, Target, TrendingUp } from '@lucide/svelte';
	import { getProgressStore } from '../app/progress.svelte';
	import { phases, skillNodes } from '../data/skillTreeData';

	const progress = getProgressStore();

	const currentPhase = $derived.by(() => {
		return (
			phases.find((phase) => {
				const phaseNodes = skillNodes.filter((node) => node.phase === phase.id);
				const completed = phaseNodes.filter((node) => {
					const status = progress.statusFor(node.id);
					return status === 'completed' || status === 'mastered';
				}).length;
				return completed < phaseNodes.length;
			}) ?? phases[0]
		);
	});

	const phaseProgress = $derived.by(() =>
		phases.map((phase) => {
			const phaseNodes = skillNodes.filter((node) => node.phase === phase.id);
			const completed = phaseNodes.filter((node) => {
				const status = progress.statusFor(node.id);
				return status === 'completed' || status === 'mastered';
			}).length;

			return {
				phase,
				total: phaseNodes.length,
				completed,
				percentage: Math.round((completed / phaseNodes.length) * 100)
			};
		})
	);

	const nextNodes = $derived(
		skillNodes.filter((node) => progress.statusFor(node.id) === 'available').slice(0, 3)
	);
</script>

<div class="c-view c-dashboard">
	<header class="c-page-header">
		<div>
			<p class="c-eyebrow">Learning overview</p>
			<h1>Dashboard</h1>
			<p class="c-page-header__lead">
				Track your progression through the curriculum and pick up where you left off.
			</p>
		</div>
		<a class="c-text-link" href="/skill-tree">
			Open skill tree
			<ArrowRight size={16} aria-hidden="true" />
		</a>
	</header>

	<section class="c-stat-grid" aria-label="Progress summary">
		<article class="c-stat">
			<span class="c-stat__icon c-stat__icon--accent">
				<TrendingUp size={20} aria-hidden="true" />
			</span>
			<div>
				<p class="c-stat__value">{progress.percent}%</p>
				<p class="c-stat__label">Overall progress</p>
			</div>
		</article>

		<article class="c-stat">
			<span class="c-stat__icon c-stat__icon--success">
				<Award size={20} aria-hidden="true" />
			</span>
			<div>
				<p class="c-stat__value">{progress.completedCount}</p>
				<p class="c-stat__label">Skills completed</p>
			</div>
		</article>

		<article class="c-stat">
			<span class="c-stat__icon c-stat__icon--warning">
				<Clock size={20} aria-hidden="true" />
			</span>
			<div>
				<p class="c-stat__value">{progress.inProgressCount}</p>
				<p class="c-stat__label">In progress</p>
			</div>
		</article>

		<article class="c-stat">
			<span class="c-stat__icon c-stat__icon--project">
				<Target size={20} aria-hidden="true" />
			</span>
			<div>
				<p class="c-stat__value">Phase {currentPhase.id}</p>
				<p class="c-stat__label">Current phase</p>
			</div>
		</article>
	</section>

	<section class="c-card">
		<header class="c-card__header">
			<div>
				<p class="c-eyebrow">Curriculum</p>
				<h2>Phase progress</h2>
			</div>
			<span class="c-card__meta">
				{progress.completedCount} / {progress.total} skills
			</span>
		</header>

		<ol class="c-phase-list">
			{#each phaseProgress as item (item.phase.id)}
				<li class="c-phase">
					<div class="c-phase__row">
						<div class="c-phase__label">
							<span
								class="c-phase__dot"
								style={`--phase-color: ${item.phase.color}`}
								aria-hidden="true"
							></span>
							<span>
								<span class="c-phase__title">Phase {item.phase.id}: {item.phase.title}</span>
								<span class="c-phase__description">{item.phase.description}</span>
							</span>
						</div>
						<span class="c-phase__count">{item.completed}/{item.total}</span>
					</div>
					<div
						class="c-meter"
						role="progressbar"
						aria-label={`Phase ${item.phase.id} progress`}
						aria-valuenow={item.percentage}
						aria-valuemin={0}
						aria-valuemax={100}
					>
						<span
							class="c-meter__bar"
							style={`width: ${item.percentage}%; --meter-color: ${item.phase.color}`}
						></span>
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<div class="c-dashboard__split">
		<section class="c-card">
			<header class="c-card__header">
				<div>
					<p class="c-eyebrow">Unlocked</p>
					<h2>Recommended next steps</h2>
				</div>
			</header>

			{#if nextNodes.length === 0}
				<p class="c-empty">
					No nodes are available right now. Complete the current skill to unlock the next branch.
				</p>
			{:else}
				<ul class="c-next-list">
					{#each nextNodes as node (node.id)}
						<li>
							<a class="c-next" href="/skill-tree">
								<span>
									<span class="c-next__title">{node.title}</span>
									<span class="c-next__description">{node.description}</span>
								</span>
								<span class="c-next__meta">
									<span class="c-tag c-tag--{node.type}">{node.type}</span>
									<span>{node.estimatedTime}</span>
								</span>
							</a>
						</li>
					{/each}
				</ul>
			{/if}
		</section>

		<section class="c-card c-current-phase">
			<header class="c-card__header">
				<div>
					<p class="c-eyebrow">Now</p>
					<h2>Current phase</h2>
				</div>
				<Map size={20} class="u-text-accent" aria-hidden="true" />
			</header>

			<p class="c-current-phase__number" style={`--phase-color: ${currentPhase.color}`}>
				<span>PHASE</span>
				<strong>{String(currentPhase.id).padStart(2, '0')}</strong>
			</p>
			<h3>{currentPhase.title}</h3>
			<p class="c-current-phase__description">{currentPhase.description}</p>
			<a class="c-text-link" href="/skill-tree">
				View curriculum
				<ArrowRight size={16} aria-hidden="true" />
			</a>
		</section>
	</div>
</div>
