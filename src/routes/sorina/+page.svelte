<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import PhoneMockup from '$lib/components/PhoneMockup.svelte';
</script>

<svelte:head>
	<title>Sorina - Lucky21Labs</title>
</svelte:head>

<div class="section section--tight">
	<div class="wrap split split--art" style="align-items:center">
		<div class="stack-lg">
			<span class="eyebrow" use:reveal>Sorina · iOS &amp; Android</span>
			<h1 class="display h-lg" use:reveal>
				Say the things that<br /><em class="ital ink-accent">matter most.</em>
			</h1>
			<p class="lede" use:reveal>
				Sorina is a gentle relationship app that helps couples actually
				communicate. Daily prompts, honest check-ins, and small shared rituals
				that turn good intentions into real connection.
			</p>
			<div class="pill-row" use:reveal><span class="status" data-s="testing">In final testing</span></div>
			<div class="hero__cta-row" use:reveal>
				<!--<button class="btn btn-primary" onclick={(e) => e.preventDefault()}>Join the waitlist <span class="arr">→</span></button>-->
				<a class="btn btn-ghost" href="/legal/privacy/sorina/">How we handle your data</a>
			</div>
		</div>
		<div use:reveal style="display:flex; justify-content:center; gap:22px">
			<PhoneMockup
				src="/sorina-app.svg" 
				alt="Sorina | Relationship Journal"/>
			<div style="margin-top:36px">
				<PhoneMockup 
					src="/sorina-app.svg" 
					alt="Sorina | Relationship Journal"/>
			</div>
		</div>
	</div>
</div>

<div class="section bg-2">
	<div class="wrap">
		<span class="eyebrow" use:reveal>How Sorina helps</span>
		<h2 class="display h-md" use:reveal style="margin:14px 0 36px; max-width:20ch">
			Connection is a practice. Sorina makes it a daily one.
		</h2>
		<div class="grid cols-3">
			<div class="card" use:reveal style="padding:30px">
				<div class="sorina-icon">
					<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
				</div>
				<h3 class="display h-sm" style="font-size:22px">Daily prompts</h3>
				<p class="muted" style="margin-top:8px">Thoughtful questions that spark the conversations you keep meaning to have.</p>
			</div>
			<div class="card" use:reveal style="padding:30px">
				<div class="sorina-icon">
					<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
				</div>
				<h3 class="display h-sm" style="font-size:22px">Shared check-ins</h3>
				<p class="muted" style="margin-top:8px">A simple way to share how you're really feeling - and notice when your partner needs you.</p>
			</div>
			<div class="card" use:reveal style="padding:30px">
				<div class="sorina-icon">
					<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
				</div>
				<h3 class="display h-sm" style="font-size:22px">Rituals that stick</h3>
				<p class="muted" style="margin-top:8px">Small recurring moments - gratitude, plans, repair - that compound into something lasting.</p>
			</div>
		</div>
	</div>
</div>

<div class="section">
	<div class="wrap" style="text-align:center; max-width:680px">
		<span class="eyebrow eyebrow--plain" use:reveal style="justify-content:center">Just between the two of you</span>
		<h2 class="display h-md" use:reveal style="margin:14px 0 18px">What you share with each other stays between you.</h2>
		<p class="lede" use:reveal style="margin-inline:auto">
			Your conversations are private to your relationship. We don't sell your data
			and we don't train models on your messages - we collect only what's needed
			to make Sorina work for the two of you.
		</p>
	</div>
</div>
