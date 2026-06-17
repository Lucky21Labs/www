<script lang="ts">
	import { page } from '$app/stores';
	import { error } from '@sveltejs/kit';
	import { reveal } from '$lib/actions/reveal';
	import { staggeredReveal } from '$lib/actions/reveal';
	import { getAppBySlug, getOtherApps, apps } from '$lib/data/apps';
	import StatusPill from '$lib/components/StatusPill.svelte';
	import FeatureList from '$lib/components/FeatureList.svelte';
	import PhoneMockup from '$lib/components/PhoneMockup.svelte';
	import ProductCard from '$lib/components/ProductCard.svelte';

	let slug = $derived($page.params.slug);

	let app = $derived(slug ? getAppBySlug(slug) : null);
	let otherApps = $derived(slug ? getOtherApps(slug, 3) : []);
	let half = $derived(app ? Math.ceil(app.feats.length / 2) : 0);
	
</script>

<svelte:head>
	<title>{app?.name ?? 'App'} - Lucky21Labs</title>
</svelte:head>

{#if app}
	<div class="section section--tight">
		<div class="wrap">
			<a class="btn-quiet" href="/togu">← Togu line</a>
			<div class="split split--art" style="margin-top:26px; align-items:center">
				<div class="stack-lg">
					<div class="pill-row" use:reveal>
						<StatusPill status={app.status} label={app.statusLabel} />
						<span class="tag">{app.platform}</span>
					</div>
					<h1 class="display h-lg" use:reveal>{app.name}</h1>
					<p class="lede" use:reveal>{app.tagline}</p>
					<div use:reveal>
						{#if app.status === 'live'}
							{#if app.iosLink != undefined && app.iosLink != null}
								<a class="app-store-image-link" href={app.iosLink} title="Download on the App Store">
									<img class="app-store" src="/app_store_badge.svg" title="Download on the App Store" alt="Download on the App Store" />
								</a>
							{:else}
								{app.iosLink}
								<a class="btn btn-primary" href={app.cta.href}>
									{app.cta.label} <span class="arr">→</span>
								</a>
							{/if}
						{:else}
							<span class="arr">Coming soon</span>	
						{/if}
					</div>
				</div>
				<div use:reveal style="display:flex; justify-content:center">
					{#if app.appImage}
						<PhoneMockup src={app.appImage} alt={`${app.name} app screenshot`} />
					{:else}
						<PhoneMockup />
					{/if}
				</div>
			</div>
		</div>
	</div>

	<div class="section--tight bg-2">
		<div class="wrap">
			<span class="eyebrow" use:reveal>What it does</span>
			<div class="grid cols-2" style="margin-top:24px; gap:0 64px">
				<div>
					<FeatureList features={app.feats.slice(0, half)} />
				</div>
				<div>
					<FeatureList features={app.feats.slice(half)} />
				</div>
			</div>
		</div>
	</div>

	<div class="section--tight">
		<div class="wrap" style="text-align:center">
			<span class="eyebrow eyebrow--plain" use:reveal style="justify-content:center">
				More from the line
			</span>
			<div class="grid cols-3" use:staggeredReveal style="margin-top:24px; text-align:left">
				{#each otherApps as oa}
					<ProductCard
						slug={oa.slug}
						name={oa.name}
						status={oa.status}
						statusLabel={oa.statusLabel}
						tagline={oa.tagline.split('.')[0] + '.'}
						href="/togu/{oa.slug}"
						imageUrl={oa.imageUrl}
						background={oa.bgColor}
					/>
				{/each}
			</div>
		</div>
	</div>
{:else}
	{error(404, 'App not found')}
{/if}
