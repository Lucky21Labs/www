/**
 * Scroll-triggered reveal action.
 * Uses inline styles exclusively (no CSS class dependency) so the
 * visible state can't be overridden by CSS specificity issues.
 *
 * Usage: <div use:reveal={{ delay: 55 }}>content</div>
 */
export function reveal(
	node: HTMLElement,
	params: { delay?: number } = {}
) {
	const delay = params.delay ?? 0;

	// Start invisible
	node.style.opacity = '0';
	node.style.transform = 'translateY(22px)';
	node.style.transition =
		'opacity .7s cubic-bezier(.2,.7,.2,1), transform .7s cubic-bezier(.2,.7,.2,1)';
	node.style.transitionDelay = `${delay}ms`;

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					// Transition to visible - inline styles beat CSS classes,
					// so we must also set the visible state inline.
					node.style.opacity = '1';
					node.style.transform = 'none';
					observer.unobserve(node);
				}
			}
		},
		{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}

/**
 * Staggered reveal - applies incremental delays to children.
 * Usage: <div use:staggeredReveal={{ maxDelay: 330 }}>
 *   <div>item 1</div>
 *   <div>item 2</div>
 *   ...
 * </div>
 */
export function staggeredReveal(
	node: HTMLElement,
	params: { maxDelay?: number } = {}
) {
	const maxDelay = params.maxDelay ?? 330;
	const children = Array.from(node.children) as HTMLElement[];

	const cleanup: (() => void)[] = [];

	children.forEach((child, i) => {
		const delay = Math.min(i, 6) * (maxDelay / 6);
		child.style.opacity = '0';
		child.style.transform = 'translateY(22px)';
		child.style.transition =
			'opacity .7s cubic-bezier(.2,.7,.2,1), transform .7s cubic-bezier(.2,.7,.2,1)';
		child.style.transitionDelay = `${delay}ms`;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						child.style.opacity = '1';
						child.style.transform = 'none';
						observer.unobserve(child);
					}
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
		);

		observer.observe(child);
		cleanup.push(() => observer.disconnect());
	});

	return {
		destroy() {
			cleanup.forEach((fn) => fn());
		}
	};
}

/**
 * Apply stagger on direct children.
 * Sugar for staggeredReveal with default timing.
 */
export function staggerCards(node: HTMLElement) {
	return staggeredReveal(node, { maxDelay: 330 });
}
