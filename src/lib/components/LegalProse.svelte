<script lang="ts">
	import type { LegalDoc } from '$lib/data/legal';

	let { doc }: { doc: LegalDoc } = $props();
</script>

<div class="split prose-layout" style="grid-template-columns: 220px 1fr; gap:48px; margin-top:40px; align-items:start">
	<nav class="toc">
		{#each doc.sections as s}
			<a href="#sec-{s.id}">{s.heading}</a>
		{/each}
	</nav>
	<div class="prose">
		{#each doc.sections as s}
			<section id="sec-{s.id}">
				<h2>{s.heading}</h2>
				{@html s.body}
			</section>
		{/each}
	</div>
</div>
