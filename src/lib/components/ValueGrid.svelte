<script lang="ts">
	import { staggeredReveal } from '$lib/actions/reveal';

	interface Value {
		number: string;
		heading: string;
		text: string;
	}

	let { values }: { values: Value[] } = $props();
</script>

<div class="values" use:staggeredReveal>
	{#each values as v}
		<div class="value">
			<h3><span class="value__n">{v.number}</span> {v.heading}</h3>
			<p>{v.text}</p>
		</div>
	{/each}
</div>
