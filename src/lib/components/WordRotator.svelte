<script lang="ts">
	let { words = ['sharp', 'private', 'honest', 'refined', 'bespoke', 'focused'], interval = 2600 }: { words?: string[]; interval?: number } = $props();

	let index = $state(0);
	let out = $state(false);
	let currentWidth = $state(0);
	let measureEl: HTMLSpanElement | undefined = $state();

	let reduce = $state(false);

	$effect(() => {
		if (typeof window !== 'undefined') {
			reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		}
	});

	function lockWidth() {
		if (measureEl) {
			currentWidth = measureEl.getBoundingClientRect().width;
		}
	}

	$effect(() => {
		// Initial width after mount
		const raf = requestAnimationFrame(() => lockWidth());
		return () => cancelAnimationFrame(raf);
	});

	$effect(() => {
		if (words.length < 2) return;
		const tick = setInterval(() => {
			const next = (index + 1) % words.length;
			const nextWord = words[next];

			out = true;

			const timeout = setTimeout(() => {
				index = next;
				// lock width to next word
				if (measureEl) {
					measureEl.textContent = nextWord;
					currentWidth = measureEl.getBoundingClientRect().width;
				}
				out = false;
			}, reduce ? 220 : 420);

			return () => clearTimeout(timeout);
		}, interval);

		return () => clearInterval(tick);
	});

	let displayedWord = $derived(words[index] ?? words[0] ?? '');
</script>

<span
	class="rotator ital ink-accent"
	class:is-out={out}
	style={currentWidth ? `width: ${currentWidth}px` : ''}
>
	<span class="rotator__word">{displayedWord}</span>
	<span
		class="rotator__measure"
		aria-hidden="true"
		bind:this={measureEl}
	>{displayedWord}</span
	>
</span>
