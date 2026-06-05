<script lang="ts">
	import { staggeredReveal } from '$lib/actions/reveal';

	interface Feature {
		icon: string;
		heading: string;
		text: string;
	}

	let { features }: { features: Feature[] } = $props();
</script>

<div use:staggeredReveal>
	{#each features as f}
		<div class="feat">
			<div class="feat__icon">{f.icon}</div>
			<div>
				<h4>{f.heading}</h4>
				<p>{f.text}</p>
			</div>
		</div>
	{/each}
</div>
