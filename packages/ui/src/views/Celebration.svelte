<script lang="ts">
	interface Props {
		active: boolean;
	}

	const { active }: Props = $props();

	const pieces = Array.from({ length: 36 }, (_, index) => ({
		left: (index * 37) % 100,
		delay: ((index * 7) % 12) / 20,
		duration: 1.2 + ((index * 11) % 10) / 20,
		drift: ((index * 13) % 160) - 80,
		rotation: (index * 47) % 360,
		color: [
			'var(--accent)',
			'var(--primary)',
			'var(--success)',
			'var(--warning)',
			'var(--node-project)'
		][index % 5]
	}));
</script>

{#if active}
	<div class="c-celebration" aria-hidden="true">
		{#each pieces as piece, index (index)}
			<span
				style={`--left: ${piece.left}%; --delay: ${piece.delay}s; --duration: ${piece.duration}s; --drift: ${piece.drift}px; --rotation: ${piece.rotation}deg; --piece-color: ${piece.color};`}
			></span>
		{/each}
	</div>
{/if}
