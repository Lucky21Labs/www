<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import { getLegalDoc } from '$lib/data/legal';
	import LegalProse from '$lib/components/LegalProse.svelte';

	const doc = getLegalDoc('privacy-togu')!;
</script>

<svelte:head>
	<title>{doc.title} - Lucky21Labs</title>
</svelte:head>

<div class="section section--tight">
	<div class="wrap">
		<span class="eyebrow" use:reveal>Legal</span>
		<h1 class="display h-lg" use:reveal style="margin:14px 0 8px">{doc.title}</h1>
		<p class="muted" use:reveal>Last updated: <strong>{doc.updated}</strong></p>

		<div style="margin-top:24px; display:flex; gap:16px; flex-wrap:wrap">
			<a class="btn btn-ghost" href="/togu/">Togu line →</a>
			<a class="btn btn-ghost" href="/legal/privacy/sorina/">Sorina Privacy</a>
			<a class="btn btn-ghost" href="/legal/terms/">Terms of Use</a>
		</div>

		<LegalProse {doc} />
	</div>
</div>
