<script lang="ts">
	import { page } from '$app/stores';
	import { error } from '@sveltejs/kit';
	import { reveal } from '$lib/actions/reveal';
	import { getLegalDoc } from '$lib/data/legal';
	import LegalProse from '$lib/components/LegalProse.svelte';

	let kind = $derived($page.params.policy);
	let doc = $derived(getLegalDoc(`privacy-${kind}`) ?? getLegalDoc('privacy'));

	let title = $derived(doc?.title ?? 'Not found');
	let productName = $derived(kind === 'togu' ? 'Togu' : kind === 'sorina' ? 'Sorina' : '');
	let productHref = $derived(kind === 'togu' ? '/togu' : kind === 'sorina' ? '/sorina' : '/');
</script>

<svelte:head>
	<title>{title} - Lucky21Labs</title>
</svelte:head>

{#if doc}
	<div class="section section--tight">
		<div class="wrap">
			<a class="btn-quiet" href="/legal/privacy/" use:reveal>← Togu Privacy</a>
			<span class="eyebrow" use:reveal style="margin-top:24px">{productName} - Legal</span>
			<h1 class="display h-lg" use:reveal style="margin:14px 0 8px">{doc.title}</h1>
			<p class="muted" use:reveal>Last updated: <strong>{doc.updated}</strong></p>

			<div style="margin-top:24px; display:flex; gap:16px; flex-wrap:wrap">
				<a class="btn btn-ghost" href={productHref}>{productName} →</a>
			</div>

			<LegalProse {doc} />
		</div>
	</div>
{:else}
	{error(404, 'Policy not found')}
{/if}
