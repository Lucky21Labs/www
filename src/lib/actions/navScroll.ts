/**
 * Scroll detection for sticky nav.
 * Adds `is-scrolled` class when page is scrolled past threshold.
 *
 * Usage: <nav use:navScroll={8}>...</nav>
 */
export function navScroll(node: HTMLElement, threshold = 8) {
	function onScroll() {
		node.classList.toggle('is-scrolled', window.scrollY > threshold);
	}

	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll(); // initial check

	return {
		destroy() {
			window.removeEventListener('scroll', onScroll);
		}
	};
}
