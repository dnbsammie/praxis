<script lang="ts">
	import {
		BookOpen,
		Cloud,
		Code,
		Database,
		GitBranch,
		Lock,
		Search,
		Zap,
		type LucideIcon
	} from '@lucide/svelte';
	import { docCategories, parseDocContent, type DocCategory } from '../data/docs';
	import RichText from './RichText.svelte';

	const iconMap: Record<DocCategory['icon'], LucideIcon> = {
		Zap,
		Code,
		GitBranch,
		Database,
		Cloud,
		Lock
	};

	let query = $state('');
	let selectedCategoryId = $state(docCategories[0].id);
	let selectedArticleTitle = $state(docCategories[0].articles[0].title);

	const filteredCategories = $derived.by(() => {
		const needle = query.trim().toLowerCase();
		if (!needle) return docCategories;

		return docCategories
			.map((category) => ({
				...category,
				articles: category.articles.filter(
					(article) =>
						article.title.toLowerCase().includes(needle) ||
						article.content.toLowerCase().includes(needle)
				)
			}))
			.filter(
				(category) => category.articles.length > 0 || category.title.toLowerCase().includes(needle)
			);
	});

	const selectedCategory = $derived(
		docCategories.find((category) => category.id === selectedCategoryId) ?? docCategories[0]
	);

	const selectedArticle = $derived(
		selectedCategory.articles.find((article) => article.title === selectedArticleTitle) ??
			selectedCategory.articles[0]
	);

	const blocks = $derived(parseDocContent(selectedArticle.content));

	const allArticles = $derived(
		docCategories.flatMap((category) => category.articles.map((article) => ({ category, article })))
	);

	const articleIndex = $derived(
		allArticles.findIndex(
			(entry) =>
				entry.category.id === selectedCategory.id && entry.article.title === selectedArticle.title
		)
	);

	const previousArticle = $derived(articleIndex > 0 ? allArticles[articleIndex - 1] : null);
	const nextArticle = $derived(
		articleIndex >= 0 && articleIndex < allArticles.length - 1
			? allArticles[articleIndex + 1]
			: null
	);

	const readTime = $derived(
		Math.max(
			1,
			Math.round(selectedArticle.content.trim().split(/\s+/).filter(Boolean).length / 200)
		)
	);

	const selectCategory = (categoryId: string) => {
		const category = docCategories.find((entry) => entry.id === categoryId);
		if (!category) return;
		selectedCategoryId = category.id;
		selectedArticleTitle = category.articles[0].title;
	};

	const selectArticle = (categoryId: string, title: string) => {
		selectedCategoryId = categoryId;
		selectedArticleTitle = title;
	};

	const goToArticle = (entry: { category: DocCategory; article: { title: string } }) => {
		selectArticle(entry.category.id, entry.article.title);
	};
</script>

<div class="c-docs">
	<aside class="c-docs__aside" aria-label="Documentation navigation">
		<div class="c-docs__search">
			<label class="u-visually-hidden" for="docs-search">Search documentation</label>
			<Search size={16} aria-hidden="true" />
			<input
				id="docs-search"
				type="search"
				placeholder="Search documentation..."
				bind:value={query}
				autocomplete="off"
			/>
		</div>

		<nav class="c-docs__nav" aria-label="Documentation contents">
			{#if filteredCategories.length === 0}
				<p class="c-empty">No articles match “{query}”.</p>
			{:else}
				{#each filteredCategories as category (category.id)}
					{@const CategoryIcon = iconMap[category.icon]}
					{@const expanded =
						category.id === selectedCategoryId ||
						(query.trim().length > 0 && category.articles.length > 0)}
					<div class="c-docs__group">
						<button
							type="button"
							class="c-docs__category"
							class:is-active={category.id === selectedCategoryId}
							aria-expanded={expanded}
							onclick={() => selectCategory(category.id)}
						>
							<CategoryIcon size={17} aria-hidden="true" />
							<span>{category.title}</span>
							<span class="c-docs__count">{category.articles.length}</span>
						</button>

						{#if expanded}
							<ul class="c-docs__articles">
								{#each category.articles as article (article.title)}
									<li>
										<button
											type="button"
											class="c-docs__article-link"
											class:is-active={article.title === selectedArticle.title &&
												category.id === selectedCategory.id}
											onclick={() => selectArticle(category.id, article.title)}
										>
											{article.title}
										</button>
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				{/each}
			{/if}
		</nav>
	</aside>

	<article class="c-docs__content">
		<div class="c-docs__article">
			<header class="c-docs__header">
				<p class="c-docs__breadcrumb">
					<BookOpen size={15} aria-hidden="true" />
					{selectedCategory.title}
					<span aria-hidden="true">/</span>
					{selectedArticle.title}
				</p>
				<h1>{selectedArticle.title}</h1>
				<p class="c-docs__meta">
					{blocks.length} blocks · {readTime} min read
				</p>
			</header>

			<div class="c-docs__body">
				{#each blocks as block, index (index)}
					{#if block.type === 'heading'}
						<h2>{block.text}</h2>
					{:else if block.type === 'list'}
						<ul class="c-docs__list">
							{#each block.items as item, itemIndex (itemIndex)}
								<li><RichText text={item} /></li>
							{/each}
						</ul>
					{:else if block.type === 'code'}
						<div class="c-code-block">
							<div class="c-code-block__bar">
								<span>{block.language || 'text'}</span>
								<span aria-hidden="true">source</span>
							</div>
							<pre><code>{block.text}</code></pre>
						</div>
					{:else}
						<p><RichText text={block.text} /></p>
					{/if}
				{/each}
			</div>

			<nav class="c-docs__pager" aria-label="Article navigation">
				{#if previousArticle}
					<button type="button" onclick={() => goToArticle(previousArticle)}>
						<span class="c-docs__pager-label">← Previous</span>
						<span>{previousArticle.article.title}</span>
					</button>
				{:else}
					<span></span>
				{/if}

				{#if nextArticle}
					<button type="button" class="is-next" onclick={() => goToArticle(nextArticle)}>
						<span class="c-docs__pager-label">Next →</span>
						<span>{nextArticle.article.title}</span>
					</button>
				{/if}
			</nav>
		</div>
	</article>
</div>
