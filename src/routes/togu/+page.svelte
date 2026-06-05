<script lang="ts">
	import { reveal, staggeredReveal } from '$lib/actions/reveal';
	import WordRotator from '$lib/components/WordRotator.svelte';
	import ValueGrid from '$lib/components/ValueGrid.svelte';
	import ProductCard from '$lib/components/ProductCard.svelte';
	import { apps } from '$lib/data/apps';

	const toguValues = [
		{ number: '✓', heading: 'On-device', text: 'Your photos and videos never leave your phone. No upload, no server, no exception.' },
		{ number: '✓', heading: 'Pay once', text: 'Buy it and it\'s yours. No subscription timer, no feature paywalls.' },
		{ number: '✓', heading: 'No ads', text: 'No banners, no interstitials, no "watch a video to continue."' },
		{ number: '✓', heading: 'No tracking', text: 'No analytics SDK reading over your shoulder. We don\'t want your data.' }
	];
</script>

<svelte:head>
	<title>The Togu line - Lucky21Labs</title>
</svelte:head>

<div class="section section--tight">
	<div class="wrap">
		<span class="eyebrow" use:reveal>The Togu line · iOS</span>
		<h1 class="display h-lg" use:reveal style="margin:16px 0 22px; max-width:16ch">
			<em class="ital">Togu</em> - Japanese for <span class="ink-accent">to sharpen, to refine.</span>
		</h1>
		<p class="lede" use:reveal>
			A growing family of focused iOS apps for working with your media. Each one
			does a single job exceptionally well. Privacy-first and fully on-device -
			no accounts, no cloud, no in-app purchases, no subscriptions, no bullshit.
		</p>
		<div class="pill-row" use:reveal style="margin-top:28px">
			<span class="tag">On-device only</span>
			<span class="tag">Pay once</span>
			<span class="tag">No tracking</span>
			<span class="tag">No subscriptions</span>
		</div>
		<div use:reveal style="margin-top:28px">
			<a class="btn-quiet" href="/legal/privacy/">Togu Privacy Policy →</a>
		</div>
	</div>
</div>

<div class="section--tight" style="padding-top:0">
	<div class="wrap">
		<div class="grid cols-2">
			{#each apps as app}
				<ProductCard
					slug={app.slug}
					name={app.name}
					status={app.status}
					statusLabel={app.statusLabel}
					tagline={app.tagline}
					imageUrl={app.imageUrl}
					href="/togu/{app.slug}"
					background={app.bgColor}
				/>
			{/each}
		</div>
	</div>
</div>

<div class="section bg-2">
	<div class="wrap">
		<span class="eyebrow" use:reveal>The Togu promise</span>
		<ValueGrid values={toguValues} />
		<p class="muted" use:reveal style="margin-top:22px; font-size:14px; max-width:60ch">
			The Togu promise applies to the Togu line specifically. Other Lucky21Labs
			products - like Sorina - may use different models that suit what they do.
		</p>
	</div>
</div>
