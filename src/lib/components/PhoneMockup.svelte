<script lang="ts">
	let { src, alt = '' }: { src?: string; alt?: string } = $props();
</script>

<div class="phone">
	<div class="phone__screen">
		{#if src}
			<img {src} {alt} />
		{:else}
			<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--ink-3);font-family:var(--font-mono);font-size:11px;text-align:center;padding:20px">
				Drop app screenshot
			</div>
		{/if}
	</div>
</div>
