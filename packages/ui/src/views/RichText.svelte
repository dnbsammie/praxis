<script lang="ts">
	interface Props {
		text: string;
	}

	const { text }: Props = $props();

	type Segment = { type: 'text' | 'strong' | 'code'; value: string };

	const segments = $derived.by<Segment[]>(() => {
		const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
		return parts.map((part) => {
			if (part.startsWith('**') && part.endsWith('**')) {
				return { type: 'strong', value: part.slice(2, -2) };
			}
			if (part.startsWith('`') && part.endsWith('`')) {
				return { type: 'code', value: part.slice(1, -1) };
			}
			return { type: 'text', value: part };
		});
	});
</script>

{#each segments as segment, index (index)}
	{#if segment.type === 'strong'}
		<strong>{segment.value}</strong>
	{:else if segment.type === 'code'}
		<code>{segment.value}</code>
	{:else}
		{segment.value}
	{/if}
{/each}
