type ScrollTarget = string | HTMLElement | number;

interface ScrollOptions {
	offset?: number;
	behavior?: ScrollBehavior;
}

function prefersReducedMotion(): boolean {
	return (
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

/**
 * Scroll to a selector, an element, or a document position.
 */
function scrollTo(target: ScrollTarget, { offset = 0, behavior }: ScrollOptions = {}): void {
	if (typeof window === 'undefined') return;

	let top: number;

	if (typeof target === 'number') {
		top = target;
	} else {
		const element =
			typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
		if (!element) return;
		top = element.getBoundingClientRect().top + window.scrollY;
	}

	window.scrollTo({
		top: top - offset,
		behavior: behavior ?? (prefersReducedMotion() ? 'auto' : 'smooth')
	});
}

/**
 * Reveals a footer panel as it enters the viewport without pulling in an
 * animation library. Attach it to the footer element; the panel opt in with
 * `data-footer-panel`.
 */
export function footerParallax(node: HTMLElement) {
	if (typeof window === 'undefined') return;

	const panel = node.querySelector<HTMLElement>('[data-footer-panel]');
	if (!panel) return;

	const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
	let frame = 0;

	const update = () => {
		frame = 0;

		if (motionPreference.matches) {
			panel.style.removeProperty('--footer-shift');
			return;
		}

		const { top, height } = node.getBoundingClientRect();
		if (height === 0) return;

		const progress = Math.min(1, Math.max(0, (window.innerHeight - top) / height));
		panel.style.setProperty('--footer-shift', `${-35 * (1 - progress)}%`);
	};

	const schedule = () => {
		if (frame) return;
		frame = window.requestAnimationFrame(update);
	};

	const onMotionPreferenceChange = () => update();

	update();
	window.addEventListener('scroll', schedule, { passive: true });
	window.addEventListener('resize', schedule);
	motionPreference.addEventListener('change', onMotionPreferenceChange);

	return () => {
		if (frame) window.cancelAnimationFrame(frame);
		window.removeEventListener('scroll', schedule);
		window.removeEventListener('resize', schedule);
		motionPreference.removeEventListener('change', onMotionPreferenceChange);
		panel.style.removeProperty('--footer-shift');
	};
}

export const scrollSystem = {
	scrollTo
};
