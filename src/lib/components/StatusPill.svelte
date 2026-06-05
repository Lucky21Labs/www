<script lang="ts">
	import type { AppStatus } from '$lib/data/apps';

	let { status, label }: { status: AppStatus; label: string } = $props();
</script>

<span class="status" data-s={status}>{label}</span>
