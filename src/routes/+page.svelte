<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import WordRotator from '$lib/components/WordRotator.svelte';
	import ValueGrid from '$lib/components/ValueGrid.svelte';
	import ProductCard from '$lib/components/ProductCard.svelte';
	import { apps } from '$lib/data/apps';

	const studioValues = [
		{ number: '01', heading: 'Built with restraint', text: 'Small, focused products that do one thing genuinely well - not bloated platforms.' },
		{ number: '02', heading: 'Crafted, not assembled', text: 'Fast, considered, and finished. The details are the product.' },
		{ number: '03', heading: 'Honest by default', text: 'No dark patterns. We\'re clear about what an app does, what it costs, and what it touches.' },
		{ number: '04', heading: 'Whatever\'s needed', text: 'Apps, SaaS, internal tools. When we find a problem worth owning, we go deep.' }
	];
</script>

<svelte:head>
	<title>Lucky21Labs - Small, sharp software.</title>
</svelte:head>

<div class="hero hero--studio">
	<div class="wrap">
		<span class="eyebrow" use:reveal>Lucky21Labs - independent software studio</span>
		<h1 class="display h-xl" use:reveal style="margin:18px 0 26px">
			We build small,<br />
			<WordRotator /> software<br />
			that respects people.
		</h1>
		<p class="lede" use:reveal>
			An independent studio making mobile apps, SaaS, and bespoke tools - built
			with care and a little restraint. Our
			<strong style="color:var(--ink)">Togu</strong> line takes it further: fully
			private, on-device, no subscriptions, no nonsense.
		</p>
		<div class="hero__cta-row" use:reveal style="margin-top:30px">
			<a class="btn btn-primary" href="/togu">Explore the Togu line <span class="arr">→</span></a>
			<a class="btn btn-ghost" href="/#studio">About the studio</a>
		</div>
	</div>
</div>

<!-- How we work -->
<div class="section" id="work">
	<div class="wrap">
		<span class="eyebrow" use:reveal>How we work</span>
		<h2 class="display h-md" use:reveal style="margin:14px 0 36px; max-width:18ch">
			We pick a problem, build the smallest honest thing that solves it, and refine.
		</h2>
		<ValueGrid values={studioValues} />
	</div>
</div>

<!-- Product showcase -->
<div class="section bg-2" id="product-showcase">
	<div class="wrap">
		<div style="display:flex; align-items:end; justify-content:space-between; gap:20px; margin-bottom:36px; flex-wrap:wrap">
			<div>
				<span class="eyebrow" use:reveal>What we make</span>
				<h2 class="display h-md" use:reveal style="margin-top:14px">What we're building.</h2>
			</div>
		</div>
		<div class="grid cols-2">
			<ProductCard
				slug="togu"
				name="The Togu line"
				status={apps[0].status}
				statusLabel="iOS · 4 apps · 1 live"
				imageUrl="/togu-text-mark.svg"
				tagline="A family of focused, privacy-first iOS tools for refining your media. Sharpen, resize, watermark - on-device, no accounts, no subscriptions."
				href="/togu"
				background="var(--brand-dark)"
			/>
			<ProductCard
				slug="sorina"
				name="Sorina"
				status="testing"
				statusLabel="iOS · Android · In testing"
				tagline="A gentle relationship app that helps couples actually talk - prompts, check-ins, and shared rituals that bring you closer."
				href="/sorina"
				imageUrl="/sorina-wordmark.svg"
				background="var(--sorina-bg)"
			/>
		</div>
	</div>
</div>

<!-- Studio / about -->
<div class="section" id="studio">
	<div class="wrap split">
		<div class="stack-lg">
			<span class="eyebrow" use:reveal>The studio</span>
			<h2 class="display h-md" use:reveal>A studio looking for the right problems to go deep on.</h2>
			<p class="lede" use:reveal>
				Lucky21Labs builds mobile apps, SaaS, and whatever a good idea needs.
				Today that's a handful of small, bespoke projects - each one a chance to
				learn what people actually want. When something resonates, we commit to
				it and make it the best it can be.
			</p>
			<p class="lede" use:reveal>
				Either way, every product has to earn its place by being genuinely good:
				fast, thoughtful, and free of the nonsense the rest of the industry takes
				for granted.
			</p>
			<div use:reveal><a class="btn btn-ghost" href="/contact">Get in touch</a></div>
		</div>
		<div use:reveal>
			<div style="width:100%;height:420px;background:var(--brand-dark);border-radius:var(--radius);display:flex;align-items:center;justify-content:center;color:var(--ink-3);font-family:var(--font-mono);font-size:14px">
				<img src="/logo-light.svg" alt="Lucky21Labs logo" style="width:50%;object-fit:contain" />
			</div>
		</div>
	</div>
</div>
