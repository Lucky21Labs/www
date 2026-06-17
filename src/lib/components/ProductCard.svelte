<script lang="ts">
	import StatusPill from './StatusPill.svelte';
	import type { AppStatus } from '$lib/data/apps';

	interface Props {
		slug: string;
		name: string;
		status: AppStatus;
		statusLabel: string;
		tagline: string;
		imageUrl?: string;
		href: string;
		background?: string;
	}

	let { slug, name, status, statusLabel, tagline, imageUrl, href, background }: Props = $props();
</script>

<a class="card is-link" href={href} style="padding:30px; display:block">
	<div class="pill-row" style="margin-bottom:18px">
		<StatusPill {status} label={statusLabel} />
	</div>

	<div style="width:100%;height:200px;background:{background || 'var(--bg-2)'};border-radius:var(--radius);margin-bottom:22px;display:flex;align-items:center;justify-content:center;color:var(--ink-3);font-family:var(--font-mono);font-size:13px">
	{#if imageUrl}
		<img src={imageUrl} alt="{name} screenshot" style="width:100%;height:200px;object-fit:contain;border-radius:var(--radius)" />
	{:else}
		{name} artwork
	{/if}
	</div>

	<h3 class="display h-sm">{name}</h3>
	<p class="muted" style="margin-top:10px; max-width:44ch">{tagline}</p>

	<div class="app-card-footer">
		<div class="btn-quiet" style="margin-top:18px; color:var(--accent)">
			{status === 'live' 
				? 'View app' 
				: status === 'testing' 
					? 'Preview' 
					: 'Learn more'} →
		</div>
	</div>
</a>
