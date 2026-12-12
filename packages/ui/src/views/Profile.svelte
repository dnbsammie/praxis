<script lang="ts">
	import {
		Award,
		Calendar,
		Clock,
		Mail,
		MapPin,
		Settings,
		Target,
		TrendingUp,
		User
	} from '@lucide/svelte';
	import { getProgressStore } from '../app/progress.svelte';
	import { phases, skillNodes } from '../data/skillTreeData';

	const progress = getProgressStore();

	const joined = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

	const skillsByType = $derived.by(() => ({
		language: skillNodes.filter(
			(node) =>
				node.type === 'language' &&
				(progress.statusFor(node.id) === 'completed' || progress.statusFor(node.id) === 'mastered')
		).length,
		tool: skillNodes.filter(
			(node) =>
				node.type === 'tool' &&
				(progress.statusFor(node.id) === 'completed' || progress.statusFor(node.id) === 'mastered')
		).length,
		concept: skillNodes.filter(
			(node) =>
				node.type === 'concept' &&
				(progress.statusFor(node.id) === 'completed' || progress.statusFor(node.id) === 'mastered')
		).length,
		project: skillNodes.filter(
			(node) =>
				node.type === 'project' &&
				(progress.statusFor(node.id) === 'completed' || progress.statusFor(node.id) === 'mastered')
		).length
	}));

	const recentlyCompleted = $derived.by(() =>
		progress.items
			.filter((item) => item.completedAt)
			.toSorted(
				(a, b) => new Date(b.completedAt ?? 0).getTime() - new Date(a.completedAt ?? 0).getTime()
			)
			.slice(0, 5)
			.map((item) => skillNodes.find((node) => node.id === item.nodeId))
			.filter((node) => node !== undefined)
	);

	const achievements = $derived.by(() => [
		{
			name: 'First Steps',
			description: 'Complete your first skill',
			unlocked: progress.completedCount > 0,
			icon: '🎯'
		},
		{
			name: 'Getting Started',
			description: 'Complete 5 skills',
			unlocked: progress.completedCount >= 5,
			icon: '🚀'
		},
		{
			name: 'On a Roll',
			description: 'Complete 10 skills',
			unlocked: progress.completedCount >= 10,
			icon: '⚡'
		},
		{
			name: 'Phase Master',
			description: 'Complete an entire phase',
			unlocked: phases.some((phase) => {
				const phaseNodes = skillNodes.filter((node) => node.phase === phase.id);
				return phaseNodes.every((node) => {
					const status = progress.statusFor(node.id);
					return status === 'completed' || status === 'mastered';
				});
			}),
			icon: '👑'
		},
		{
			name: 'Polyglot',
			description: 'Complete 3 languages',
			unlocked: skillsByType.language >= 3,
			icon: '🌐'
		},
		{
			name: 'Tool Master',
			description: 'Complete 5 tools',
			unlocked: skillsByType.tool >= 5,
			icon: '🔧'
		},
		{
			name: 'Project Builder',
			description: 'Complete 3 projects',
			unlocked: skillsByType.project >= 3,
			icon: '🏗️'
		},
		{
			name: 'Perfectionist',
			description: 'Master 5 skills',
			unlocked: progress.masteredCount >= 5,
			icon: '⭐'
		}
	]);
</script>

<div class="c-view c-profile">
	<header class="c-page-header">
		<div>
			<p class="c-eyebrow">Learner record</p>
			<h1>Profile</h1>
			<p class="c-page-header__lead">
				Your identity, learning history and the milestones you've collected along the way.
			</p>
		</div>
		<a class="c-text-link" href="/settings">
			<Settings size={16} aria-hidden="true" />
			Manage settings
		</a>
	</header>

	<section class="c-profile-hero">
		<div class="c-profile-hero__avatar" aria-hidden="true">
			<User size={40} />
		</div>

		<div class="c-profile-hero__identity">
			<p class="c-eyebrow">Developer profile</p>
			<h2>Praxis Learner</h2>
			<p>Building the future, one skill at a time.</p>
			<ul class="c-profile-hero__meta">
				<li>
					<Mail size={15} aria-hidden="true" />
					learner@praxis.dev
				</li>
				<li>
					<MapPin size={15} aria-hidden="true" />
					Global
				</li>
				<li>
					<Calendar size={15} aria-hidden="true" />
					Joined {joined}
				</li>
			</ul>
		</div>

		<div class="c-profile-hero__progress">
			<span>{progress.percent}%</span>
			<p>curriculum complete</p>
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
		</div>
	</section>

	<section class="c-stat-grid" aria-label="Learning statistics">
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
				<p class="c-stat__hint">{progress.masteredCount} mastered</p>
			</div>
		</article>

		<article class="c-stat">
			<span class="c-stat__icon c-stat__icon--warning">
				<Target size={20} aria-hidden="true" />
			</span>
			<div>
				<p class="c-stat__value">{phases.length}</p>
				<p class="c-stat__label">Learning phases</p>
				<p class="c-stat__hint">Five-stage curriculum</p>
			</div>
		</article>

		<article class="c-stat">
			<span class="c-stat__icon c-stat__icon--project">
				<Clock size={20} aria-hidden="true" />
			</span>
			<div>
				<p class="c-stat__value">{progress.inProgressCount}</p>
				<p class="c-stat__label">In progress</p>
				<p class="c-stat__hint">Currently learning</p>
			</div>
		</article>
	</section>

	<div class="c-profile__split">
		<section class="c-card">
			<header class="c-card__header">
				<div>
					<p class="c-eyebrow">Composition</p>
					<h2>Skills by type</h2>
				</div>
			</header>

			<div class="c-skill-types">
				{#each Object.entries(skillsByType) as [type, count] (type)}
					<div class="c-skill-type">
						<span class="c-skill-type__value c-tag--{type}">{count}</span>
						<span class="c-skill-type__label">{type}s</span>
					</div>
				{/each}
			</div>
		</section>

		<section class="c-card">
			<header class="c-card__header">
				<div>
					<p class="c-eyebrow">History</p>
					<h2>Recent activity</h2>
				</div>
			</header>

			{#if recentlyCompleted.length === 0}
				<p class="c-empty">
					No completed skills yet. Start learning to build your activity record.
				</p>
			{:else}
				<ul class="c-activity">
					{#each recentlyCompleted as node (node.id)}
						{@const item = progress.items.find((entry) => entry.nodeId === node.id)}
						<li>
							<span class="c-activity__icon c-tag--{node.type}">
								<Award size={17} aria-hidden="true" />
							</span>
							<span class="c-activity__body">
								<span class="c-activity__title">{node.title}</span>
								<span class="c-activity__meta">
									{node.type} · Phase {node.phase}
								</span>
							</span>
							<span class="c-activity__date">
								{item?.completedAt ? new Date(item.completedAt).toLocaleDateString() : 'Recently'}
							</span>
						</li>
					{/each}
				</ul>
			{/if}
		</section>
	</div>

	<section class="c-card">
		<header class="c-card__header">
			<div>
				<p class="c-eyebrow">Milestones</p>
				<h2>Achievements</h2>
			</div>
			<span class="c-card__meta">
				{achievements.filter((achievement) => achievement.unlocked).length} / {achievements.length}
				unlocked
			</span>
		</header>

		<div class="c-achievements">
			{#each achievements as achievement (achievement.name)}
				<article
					class="c-achievement"
					class:is-unlocked={achievement.unlocked}
					aria-label={`${achievement.name}: ${achievement.unlocked ? 'unlocked' : 'locked'}`}
				>
					<span class="c-achievement__icon" aria-hidden="true">{achievement.icon}</span>
					<span class="c-achievement__title">{achievement.name}</span>
					<span class="c-achievement__description">{achievement.description}</span>
				</article>
			{/each}
		</div>
	</section>
</div>
