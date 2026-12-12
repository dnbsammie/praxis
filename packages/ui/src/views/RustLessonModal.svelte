<script lang="ts">
	import { onMount } from 'svelte';
	import {
		ArrowLeft,
		ArrowRight,
		BookOpen,
		Check,
		CheckCircle2,
		ChevronDown,
		ChevronRight,
		Eye,
		EyeOff,
		Lightbulb,
		Terminal,
		X
	} from '@lucide/svelte';
	import { skillNodes, type SkillNode } from '../data/skillTreeData';

	interface Props {
		node: SkillNode;
		isCompleted: boolean;
		onClose: () => void;
		onMarkComplete: (nodeId: string) => void;
		onNavigateNode?: (nodeId: string) => void;
	}

	const { node, isCompleted, onClose, onMarkComplete, onNavigateNode }: Props = $props();

	type Tab = 'theory' | 'exercise' | 'solution';

	const RUST_NODE_IDS = [
		'rust-basics',
		'rust-ownership',
		'rust-structs-enums',
		'rust-error-handling',
		'rust-traits-generics',
		'rust-concurrency'
	];

	const tabs: { id: Tab; label: string; icon: typeof BookOpen }[] = [
		{ id: 'theory', label: 'Theory', icon: BookOpen },
		{ id: 'exercise', label: 'Exercise', icon: Terminal },
		{ id: 'solution', label: 'Solution', icon: Lightbulb }
	];

	let activeTab = $state<Tab>('theory');
	let solutionRevealed = $state(false);
	let expandedConcept = $state<number | null>(0);
	let hintsVisible = $state(false);
	let copied = $state(false);
	let lastNodeId = $state('');
	let closeButton = $state<HTMLButtonElement>();

	const lesson = $derived(node.rustLesson);
	const rustNodes = $derived(
		skillNodes.filter((candidate) => RUST_NODE_IDS.includes(candidate.id))
	);
	const currentIndex = $derived(RUST_NODE_IDS.indexOf(node.id));
	const previousNode = $derived(
		currentIndex > 0
			? (skillNodes.find((candidate) => candidate.id === RUST_NODE_IDS[currentIndex - 1]) ?? null)
			: null
	);
	const nextNode = $derived(
		currentIndex >= 0 && currentIndex < RUST_NODE_IDS.length - 1
			? (skillNodes.find((candidate) => candidate.id === RUST_NODE_IDS[currentIndex + 1]) ?? null)
			: null
	);

	$effect(() => {
		if (lastNodeId === node.id) return;
		lastNodeId = node.id;
		activeTab = 'theory';
		solutionRevealed = false;
		expandedConcept = 0;
		hintsVisible = false;
		copied = false;
	});

	onMount(() => closeButton?.focus());

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			onClose();
		}
	}

	async function copySolution() {
		if (!lesson) return;
		await navigator.clipboard.writeText(lesson.solution.code);
		copied = true;
		window.setTimeout(() => (copied = false), 1800);
	}

	function navigateTo(target: SkillNode | null) {
		if (target) onNavigateNode?.(target.id);
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="c-lesson">
	<button class="c-lesson__scrim" type="button" aria-label="Close Rust lesson" onclick={onClose}
	></button>

	<div class="c-lesson__panel" role="dialog" aria-modal="true" aria-labelledby="lesson-title">
		<header class="c-lesson__header">
			<div class="c-lesson__progress" aria-label={`Rust lesson ${currentIndex + 1} of 6`}>
				<span class="c-lesson__bars" aria-hidden="true">
					{#each RUST_NODE_IDS as id, index (id)}
						<span class:is-current={id === node.id} class:is-past={index < currentIndex}></span>
					{/each}
				</span>
				<small>{currentIndex + 1} / {RUST_NODE_IDS.length}</small>
			</div>

			<div class="c-lesson__title">
				<span class="c-lesson__lang">Rust</span>
				<h2 id="lesson-title">{node.title}</h2>
			</div>

			<div class="c-lesson__actions">
				{#if isCompleted}
					<span class="c-lesson__complete">
						<CheckCircle2 size={15} aria-hidden="true" />
						Completed
					</span>
				{:else}
					<button
						type="button"
						class="c-lesson__complete-button"
						onclick={() => onMarkComplete(node.id)}
					>
						<CheckCircle2 size={15} aria-hidden="true" />
						Mark complete
					</button>
				{/if}
				<button
					bind:this={closeButton}
					type="button"
					class="c-icon-button"
					onclick={onClose}
					aria-label="Close lesson"
				>
					<X size={17} aria-hidden="true" />
				</button>
			</div>
		</header>

		{#if lesson}
			<div class="c-lesson__layout">
				<aside class="c-lesson__path" aria-label="Rust path">
					<p class="c-eyebrow">Rust path</p>
					{#each rustNodes as candidate, index (candidate.id)}
						<button
							type="button"
							class="c-lesson__path-item"
							class:is-current={candidate.id === node.id}
							aria-current={candidate.id === node.id ? 'page' : undefined}
							onclick={() => candidate.id !== node.id && onNavigateNode?.(candidate.id)}
						>
							<span>{String(index + 1).padStart(2, '0')}</span>
							<span>{candidate.title}</span>
						</button>
					{/each}
				</aside>

				<div class="c-lesson__content">
					<div class="c-lesson__tabs" role="tablist" aria-label="Lesson sections">
						{#each tabs as tab (tab.id)}
							{@const Icon = tab.icon}
							<button
								type="button"
								role="tab"
								class="c-lesson__tab"
								class:is-active={activeTab === tab.id}
								aria-selected={activeTab === tab.id}
								aria-controls={`lesson-panel-${tab.id}`}
								onclick={() => (activeTab = tab.id)}
							>
								<Icon size={15} aria-hidden="true" />
								{tab.label}
							</button>
						{/each}
					</div>

					<div id={`lesson-panel-${activeTab}`} class="c-lesson__tabpanel" role="tabpanel">
						{#if activeTab === 'theory'}
							<section class="c-lesson__section">
								<div class="c-lesson__overview">
									<p>{lesson.theory.overview}</p>
								</div>

								<div>
									<p class="c-eyebrow">Concepts</p>
									<div class="c-concepts">
										{#each lesson.theory.concepts as concept, index (concept.title)}
											<div class="c-concept" class:is-open={expandedConcept === index}>
												<button
													type="button"
													class="c-concept__trigger"
													aria-expanded={expandedConcept === index}
													onclick={() =>
														(expandedConcept = expandedConcept === index ? null : index)}
												>
													<span>{concept.title}</span>
													{#if expandedConcept === index}
														<ChevronDown size={16} aria-hidden="true" />
													{:else}
														<ChevronRight size={16} aria-hidden="true" />
													{/if}
												</button>

												{#if expandedConcept === index}
													<div class="c-concept__body">
														<p>{concept.content}</p>
														{#if concept.code}
															<pre><code>{concept.code}</code></pre>
														{/if}
													</div>
												{/if}
											</div>
										{/each}
									</div>
								</div>

								<div>
									<p class="c-eyebrow">Key takeaways</p>
									<ul class="c-lesson__keypoints">
										{#each lesson.theory.keyPoints as point (point)}
											<li>{point}</li>
										{/each}
									</ul>
								</div>
							</section>
						{:else if activeTab === 'exercise'}
							<section class="c-lesson__section">
								<div>
									<p class="c-eyebrow">Exercise</p>
									<h3>{lesson.exercise.title}</h3>
									<p class="c-lesson__muted">{lesson.exercise.description}</p>
								</div>

								<div class="c-lesson__setup">
									<span><Terminal size={14} aria-hidden="true" /> Setup</span>
									<p>{lesson.exercise.setup}</p>
								</div>

								<div>
									<p class="c-eyebrow">Requirements</p>
									<ol class="c-requirements">
										{#each lesson.exercise.requirements as requirement, index (requirement)}
											<li>
												<span>{String(index + 1).padStart(2, '0')}</span>
												<p>{requirement}</p>
											</li>
										{/each}
									</ol>
								</div>

								<div>
									<button
										type="button"
										class="c-hints-toggle"
										onclick={() => (hintsVisible = !hintsVisible)}
										aria-expanded={hintsVisible}
									>
										{#if hintsVisible}
											<EyeOff size={16} aria-hidden="true" />
											Hide hints
										{:else}
											<Eye size={16} aria-hidden="true" />
											Show hints
										{/if}
									</button>

									{#if hintsVisible}
										<ul class="c-hints">
											{#each lesson.exercise.hints as hint (hint)}
												<li>💡 <span>{hint}</span></li>
											{/each}
										</ul>
									{/if}
								</div>

								<button
									type="button"
									class="c-text-link"
									onclick={() => {
										activeTab = 'solution';
										solutionRevealed = false;
									}}
								>
									Done? Check the solution →
								</button>
							</section>
						{:else}
							<section class="c-lesson__section">
								{#if !solutionRevealed}
									<div class="c-solution-locked">
										<span class="c-solution-locked__icon" aria-hidden="true">
											<EyeOff size={26} />
										</span>
										<h3>Solution is hidden</h3>
										<p>Try the exercise in your own environment first.</p>
										<button
											type="button"
											class="c-outline-button"
											onclick={() => (solutionRevealed = true)}
										>
											<Eye size={16} aria-hidden="true" />
											Reveal solution
										</button>
									</div>
								{:else}
									<div>
										<div class="c-solution__header">
											<p class="c-eyebrow">Solution code</p>
											<button type="button" class="c-copy-button" onclick={copySolution}>
												{#if copied}
													<Check size={14} aria-hidden="true" />
													Copied
												{:else}
													Copy
												{/if}
											</button>
										</div>
										<div class="c-code-block">
											<div class="c-code-block__bar">
												<span>main.rs</span>
												<span>Rust</span>
											</div>
											<pre><code>{lesson.solution.code}</code></pre>
										</div>
									</div>

									<div>
										<p class="c-eyebrow">Explanation</p>
										<div class="c-lesson__explanation">
											<p>{lesson.solution.explanation}</p>
										</div>
									</div>
								{/if}
							</section>
						{/if}
					</div>
				</div>
			</div>

			<footer class="c-lesson__footer">
				<div>
					{#if previousNode}
						<button type="button" onclick={() => navigateTo(previousNode)}>
							<ArrowLeft size={16} aria-hidden="true" />
							<span>
								<small>Previous</small>
								{previousNode.title}
							</span>
						</button>
					{/if}
				</div>

				<span class="c-lesson__footer-meta">{node.estimatedTime} · {node.type}</span>

				<div>
					{#if nextNode}
						<button type="button" class="is-next" onclick={() => navigateTo(nextNode)}>
							<span>
								<small>Next</small>
								{nextNode.title}
							</span>
							<ArrowRight size={16} aria-hidden="true" />
						</button>
					{/if}
				</div>
			</footer>
		{/if}
	</div>
</div>
