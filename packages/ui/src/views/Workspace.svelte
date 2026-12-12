<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { Code, Play, RotateCcw, Terminal, X } from '@lucide/svelte';
	import type { SkillNode } from '../data/skillTreeData';

	interface Props {
		node: SkillNode;
		onClose: () => void;
		onComplete: () => void;
	}

	const { node, onClose, onComplete }: Props = $props();

	let code = $state(untrack(() => node.challenge?.starterCode ?? ''));
	let output = $state<string[]>([]);
	let showTerminal = $state(true);
	let gutterScroll = $state(0);
	let closeButton = $state<HTMLButtonElement>();
	let lastNodeId = $state('');
	let editor = $state<HTMLTextAreaElement>();

	$effect(() => {
		if (lastNodeId !== node.id) {
			lastNodeId = node.id;
			code = node.challenge?.starterCode ?? '';
			output = [];
			gutterScroll = 0;
		}
	});

	const lineCount = $derived(code.split('\n').length);

	onMount(() => closeButton?.focus());

	function runCode() {
		const logs: string[] = [];
		const customConsole = {
			log: (...args: unknown[]) => logs.push(args.map(String).join(' ')),
			info: (...args: unknown[]) => logs.push(args.map(String).join(' ')),
			warn: (...args: unknown[]) => logs.push(`Warning: ${args.map(String).join(' ')}`),
			error: (...args: unknown[]) => logs.push(`Error: ${args.map(String).join(' ')}`)
		};

		try {
			const runnable = new Function('console', code);
			runnable(customConsole);
			output = [
				...output,
				'> run editor.js',
				...(logs.length > 0 ? logs : ['(no output)']),
				'> process finished'
			].slice(-200);
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			output = [...output, '> run editor.js', `Error: ${message}`].slice(-200);
		}

		showTerminal = true;
	}

	function resetCode() {
		code = node.challenge?.starterCode ?? '';
		output = [];
		gutterScroll = 0;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			onClose();
			return;
		}

		if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
			event.preventDefault();
			runCode();
			return;
		}

		if (event.key !== 'Tab' || event.target !== editor || !editor) return;
		event.preventDefault();

		const start = editor.selectionStart;
		const end = editor.selectionEnd;
		code = `${code.slice(0, start)}  ${code.slice(end)}`;
		requestAnimationFrame(() => {
			if (!editor) return;
			editor.selectionStart = editor.selectionEnd = start + 2;
		});
	}

	function syncScroll(event: Event) {
		gutterScroll = (event.currentTarget as HTMLTextAreaElement).scrollTop;
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="c-modal">
	<button class="c-modal__scrim" type="button" aria-label="Close workspace" onclick={onClose}
	></button>

	<div class="c-workspace" role="dialog" aria-modal="true" aria-labelledby="workspace-title">
		<header class="c-workspace__header">
			<div class="c-workspace__title">
				<span class="c-workspace__icon"><Code size={18} aria-hidden="true" /></span>
				<div>
					<p class="c-eyebrow">Practice workspace</p>
					<h2 id="workspace-title">{node.title}</h2>
					<p>{node.description}</p>
				</div>
			</div>

			<button
				bind:this={closeButton}
				type="button"
				class="c-icon-button"
				onclick={onClose}
				aria-label="Close workspace"
			>
				<X size={18} aria-hidden="true" />
			</button>
		</header>

		<div class="c-workspace__body">
			<aside class="c-workspace__brief">
				<p class="c-eyebrow">Challenge</p>
				<h3>{node.challenge?.title ?? 'Practice task'}</h3>
				<p>
					{node.challenge?.instructions ??
						'Complete this skill to unlock the next nodes on your path.'}
				</p>

				<dl class="c-workspace__facts">
					<div>
						<dt>Estimated time</dt>
						<dd>{node.estimatedTime}</dd>
					</div>
					<div>
						<dt>Type</dt>
						<dd><span class="c-tag c-tag--{node.type}">{node.type}</span></dd>
					</div>
					<div>
						<dt>Dependencies</dt>
						<dd>{node.dependencies.length > 0 ? node.dependencies.join(', ') : 'None'}</dd>
					</div>
				</dl>

				<button type="button" class="c-primary-button" onclick={onComplete}>
					Mark as complete
				</button>
			</aside>

			<div class="c-workspace__editor">
				<div class="c-editor__bar">
					<span class="c-editor__file">
						<Code size={14} aria-hidden="true" />
						editor.js
					</span>
					<div class="c-editor__actions">
						<button
							type="button"
							class="c-icon-button"
							onclick={resetCode}
							title="Reset code"
							aria-label="Reset code"
						>
							<RotateCcw size={15} aria-hidden="true" />
						</button>
						<button type="button" class="c-run-button" onclick={runCode}>
							<Play size={14} aria-hidden="true" />
							Run
						</button>
					</div>
				</div>

				<div class="c-editor__surface">
					<pre
						class="c-editor__gutter"
						aria-hidden="true"
						style={`transform: translateY(-${gutterScroll}px)`}>
						{#each Array.from({ length: lineCount }, (_, index) => index + 1) as line (line)}
							<span>{line}</span>
						{/each}
					</pre>
					<label class="u-visually-hidden" for="workspace-code">Code editor</label>
					<textarea
						id="workspace-code"
						bind:this={editor}
						bind:value={code}
						class="c-editor__textarea"
						spellcheck="false"
						autocomplete="off"
						autocapitalize="off"
						onscroll={syncScroll}></textarea>
				</div>

				{#if showTerminal}
					<section class="c-terminal" aria-label="Terminal output">
						<div class="c-terminal__bar">
							<span>
								<Terminal size={14} aria-hidden="true" />
								Terminal
							</span>
							<button type="button" onclick={() => (showTerminal = false)}>Hide</button>
						</div>
						<div class="c-terminal__output" aria-live="polite">
							{#if output.length === 0}
								<p class="c-terminal__muted">Ready to execute code…</p>
							{:else}
								{#each output as line, index (index)}
									<p
										class:is-command={line.startsWith('>')}
										class:is-error={line.startsWith('Error:')}
									>
										{line}
									</p>
								{/each}
							{/if}
						</div>
					</section>
				{:else}
					<button type="button" class="c-terminal__toggle" onclick={() => (showTerminal = true)}>
						<Terminal size={14} aria-hidden="true" />
						Show terminal
					</button>
				{/if}
			</div>
		</div>
	</div>
</div>
