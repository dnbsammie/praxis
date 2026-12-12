<script lang="ts">
	import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from '@lucide/svelte';
	import { getProgressStore } from './progress.svelte';
	import { skillNodes, type UserProgress } from '../data/skillTreeData';

	interface Props {
		onComplete?: () => void;
	}

	const { onComplete }: Props = $props();
	const progress = getProgressStore();

	type UserLevel = 'beginner' | 'intermediate' | 'advanced';
	type Specialization = 'frontend' | 'backend' | 'fullstack' | 'devops' | 'ai';

	const levels: { value: UserLevel; label: string; description: string }[] = [
		{ value: 'beginner', label: 'Beginner', description: 'New to programming' },
		{
			value: 'intermediate',
			label: 'Intermediate',
			description: 'Know the basics, want to specialize'
		},
		{ value: 'advanced', label: 'Advanced', description: 'Experienced developer' }
	];

	const specializations: {
		value: Specialization;
		label: string;
		description: string;
	}[] = [
		{ value: 'frontend', label: 'Frontend Development', description: 'Interfaces and web apps' },
		{
			value: 'backend',
			label: 'Backend Development',
			description: 'APIs, databases and server logic'
		},
		{
			value: 'fullstack',
			label: 'Full-Stack Development',
			description: 'Both frontend and backend'
		},
		{
			value: 'devops',
			label: 'DevOps & Infrastructure',
			description: 'Deployment, CI/CD and scaling'
		},
		{ value: 'ai', label: 'AI & Machine Learning', description: 'Build intelligent applications' }
	];

	const specializationMap: Record<Specialization, string[]> = {
		frontend: ['html-css', 'javascript-basics', 'react', 'typescript', 'state-management'],
		backend: ['javascript-basics', 'nodejs', 'rest-apis', 'backend-basics', 'databases'],
		fullstack: ['html-css', 'javascript-basics', 'react', 'nodejs', 'rest-apis', 'databases'],
		devops: ['cli-basics', 'git-basics', 'docker', 'ci-cd', 'cloud-deploy'],
		ai: ['python-basics', 'nodejs', 'rest-apis', 'databases']
	};

	let step = $state(1);
	let level = $state<UserLevel>('beginner');
	let specialization = $state<Specialization>('fullstack');
	let knownSkills = $state<string[]>([]);

	const recommended = $derived(new Set(specializationMap[specialization]));
	const visibleSteps = $derived(level === 'beginner' ? [1, 2, 4] : [1, 2, 3, 4]);

	const nextFromSpecialization = () => {
		step = level === 'beginner' ? 4 : 3;
	};

	const toggleSkill = (skillId: string) => {
		knownSkills = knownSkills.includes(skillId)
			? knownSkills.filter((id) => id !== skillId)
			: [...knownSkills, skillId];
	};

	const finish = () => {
		const nextProgress: UserProgress[] = skillNodes.map((node) => {
			if (knownSkills.includes(node.id)) {
				return {
					nodeId: node.id,
					status: 'completed',
					progress: 100,
					completedAt: new Date().toISOString()
				};
			}

			const allDependenciesKnown = node.dependencies.every((dependency) =>
				knownSkills.includes(dependency)
			);

			return {
				nodeId: node.id,
				status: node.dependencies.length === 0 || allDependenciesKnown ? 'available' : 'locked',
				progress: 0
			};
		});

		progress.completeOnboarding(nextProgress);
		onComplete?.();
	};
</script>

<div class="c-onboarding">
	<div
		class="c-onboarding__panel"
		role="dialog"
		aria-modal="true"
		aria-labelledby="onboarding-title"
	>
		<header class="c-onboarding__brand">
			<span class="c-app-brand__mark" aria-hidden="true"></span>
			<span>PRAXIS / ONBOARDING</span>
		</header>

		{#if step === 1}
			<div class="c-onboarding__body">
				<p class="c-eyebrow">Step 01 / Experience</p>
				<h1 id="onboarding-title">Welcome to Praxis</h1>
				<p class="c-onboarding__lead">
					Let's calibrate the skill tree to the experience you already have.
				</p>

				<fieldset class="c-onboarding__fieldset">
					<legend>What is your current experience level?</legend>
					{#each levels as option (option.value)}
						<button
							type="button"
							class="c-choice"
							class:is-selected={level === option.value}
							aria-pressed={level === option.value}
							onclick={() => (level = option.value)}
						>
							<span>
								<span class="c-choice__title">{option.label}</span>
								<span class="c-choice__description">{option.description}</span>
							</span>
							{#if level === option.value}
								<Check size={18} aria-hidden="true" />
							{/if}
						</button>
					{/each}
				</fieldset>

				<button type="button" class="c-onboarding__primary" onclick={() => (step = 2)}>
					Continue
					<ArrowRight size={18} aria-hidden="true" />
				</button>
			</div>
		{:else if step === 2}
			<div class="c-onboarding__body">
				<p class="c-eyebrow">Step 02 / Direction</p>
				<h2 id="onboarding-title">Choose your focus</h2>
				<p class="c-onboarding__lead">
					Recommendations are prioritised, not enforced. You can explore every branch.
				</p>

				<fieldset class="c-onboarding__fieldset">
					<legend>Where do you want to go next?</legend>
					{#each specializations as option (option.value)}
						<button
							type="button"
							class="c-choice"
							class:is-selected={specialization === option.value}
							aria-pressed={specialization === option.value}
							onclick={() => (specialization = option.value)}
						>
							<span>
								<span class="c-choice__title">{option.label}</span>
								<span class="c-choice__description">{option.description}</span>
							</span>
							{#if specialization === option.value}
								<Check size={18} aria-hidden="true" />
							{/if}
						</button>
					{/each}
				</fieldset>

				<div class="c-onboarding__actions">
					<button type="button" class="c-onboarding__secondary" onclick={() => (step = 1)}>
						<ArrowLeft size={18} aria-hidden="true" />
						Back
					</button>
					<button type="button" class="c-onboarding__primary" onclick={nextFromSpecialization}>
						Continue
						<ArrowRight size={18} aria-hidden="true" />
					</button>
				</div>
			</div>
		{:else if step === 3}
			<div class="c-onboarding__body">
				<p class="c-eyebrow">Step 03 / Prior knowledge</p>
				<h2 id="onboarding-title">What do you already know?</h2>
				<p class="c-onboarding__lead">
					Select skills you're comfortable with. They'll start completed and unlock what comes next.
				</p>

				<div class="c-onboarding__skills">
					{#each skillNodes.slice(0, 15) as node (node.id)}
						<button
							type="button"
							class="c-skill-choice"
							class:is-selected={knownSkills.includes(node.id)}
							aria-pressed={knownSkills.includes(node.id)}
							onclick={() => toggleSkill(node.id)}
						>
							<span>
								<span class="c-skill-choice__title">{node.title}</span>
								<span class="c-skill-choice__meta">{node.type} · Phase {node.phase}</span>
							</span>
							{#if knownSkills.includes(node.id)}
								<CheckCircle2 size={18} aria-hidden="true" />
							{:else if recommended.has(node.id)}
								<span class="c-tag">focus</span>
							{/if}
						</button>
					{/each}
				</div>

				<div class="c-onboarding__actions">
					<button type="button" class="c-onboarding__secondary" onclick={() => (step = 2)}>
						<ArrowLeft size={18} aria-hidden="true" />
						Back
					</button>
					<button type="button" class="c-onboarding__primary" onclick={() => (step = 4)}>
						Continue
						<ArrowRight size={18} aria-hidden="true" />
					</button>
				</div>
			</div>
		{:else}
			<div class="c-onboarding__body c-onboarding__body--center">
				<div class="c-onboarding__sigil" aria-hidden="true">
					<span></span>
				</div>
				<p class="c-eyebrow">Step 04 / Ready</p>
				<h1 id="onboarding-title">Your path is ready</h1>
				<p class="c-onboarding__lead">
					A {specialization} learning path has been prepared. Start with the foundations or jump straight
					into the skills you already know.
				</p>

				<dl class="c-onboarding__summary">
					<div>
						<dt>Level</dt>
						<dd>{level}</dd>
					</div>
					<div>
						<dt>Focus</dt>
						<dd>{specialization}</dd>
					</div>
					<div>
						<dt>Prior skills</dt>
						<dd>{knownSkills.length}</dd>
					</div>
				</dl>

				<button type="button" class="c-onboarding__primary" onclick={finish}>
					Start learning
					<ArrowRight size={18} aria-hidden="true" />
				</button>
			</div>
		{/if}

		<footer class="c-onboarding__progress" aria-label="Onboarding progress">
			{#each visibleSteps as visibleStep (visibleStep)}
				<span class:is-active={step >= visibleStep}></span>
			{/each}
		</footer>
	</div>
</div>
