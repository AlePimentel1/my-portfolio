// Page motion: reveals, word lighting, cursor light, work previews, copy email.
// Content is visible without JS; the `js` class on <html> opts it into motion.

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Reveal on enter
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-rise]');
if (reduced || !('IntersectionObserver' in window)) {
	revealables.forEach((el) => el.classList.add('is-in'));
} else {
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-in');
					io.unobserve(entry.target);
				}
			}
		},
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
	);
	revealables.forEach((el) => io.observe(el));
}

// Manifesto: light words as the paragraph moves through the viewport
const lit = document.querySelector<HTMLElement>('[data-lit]');
if (lit) {
	const words = [...lit.querySelectorAll<HTMLElement>('.lit-word')];
	const update = () => {
		const rect = lit.getBoundingClientRect();
		const vh = window.innerHeight;
		// 0 when the top reaches 85% of the viewport, 1 when the bottom reaches 45%.
		const start = vh * 0.85;
		const end = vh * 0.45;
		const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height)));
		const count = Math.round(progress * words.length);
		words.forEach((w, i) => w.classList.toggle('on', i < count));
	};
	if (reduced) {
		words.forEach((w) => w.classList.add('on'));
	} else {
		let raf = 0;
		const onScroll = () => {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(update);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		update();
	}
}

// Cursor light
if (fine && !reduced) {
	const root = document.documentElement;
	let tx = window.innerWidth / 2;
	let ty = window.innerHeight * 0.2;
	let x = tx;
	let y = ty;
	let running = false;
	const tick = () => {
		x += (tx - x) * 0.08;
		y += (ty - y) * 0.08;
		root.style.setProperty('--mx', `${x.toFixed(1)}px`);
		root.style.setProperty('--my', `${y.toFixed(1)}px`);
		if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) {
			requestAnimationFrame(tick);
		} else {
			running = false;
		}
	};
	window.addEventListener(
		'pointermove',
		(e) => {
			tx = e.clientX;
			ty = e.clientY;
			if (!running) {
				running = true;
				requestAnimationFrame(tick);
			}
		},
		{ passive: true },
	);
}

// Work index: floating preview that follows the cursor
const preview = document.querySelector<HTMLElement>('[data-work-preview]');
const list = document.querySelector<HTMLElement>('[data-work-list]');
if (preview && list && fine && !reduced) {
	const imgs = [...preview.querySelectorAll<HTMLImageElement>('img')];
	let px = 0;
	let py = 0;
	let cx = 0;
	let cy = 0;
	let active = false;
	const move = () => {
		cx += (px - cx) * 0.16;
		cy += (py - cy) * 0.16;
		preview.style.setProperty('--px', `${cx.toFixed(1)}px`);
		preview.style.setProperty('--py', `${cy.toFixed(1)}px`);
		if (active) requestAnimationFrame(move);
	};
	const place = (e: PointerEvent) => {
		const w = preview.offsetWidth;
		const h = preview.offsetHeight;
		px = Math.min(window.innerWidth - w - 16, e.clientX + 28);
		py = Math.min(window.innerHeight - h - 16, Math.max(16, e.clientY - h / 2));
	};
	list.querySelectorAll<HTMLAnchorElement>('[data-preview]').forEach((row) => {
		row.addEventListener('pointerenter', (e) => {
			const src = row.dataset.preview;
			imgs.forEach((img) => img.classList.toggle('on', img.dataset.src === src));
			place(e);
			if (!active) {
				cx = px;
				cy = py;
				active = true;
				requestAnimationFrame(move);
			}
			preview.classList.add('on');
		});
		row.addEventListener('pointermove', place);
	});
	list.addEventListener('pointerleave', () => {
		preview.classList.remove('on');
		active = false;
	});
}

// Copy email
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
	btn.addEventListener('click', async () => {
		const value = btn.dataset.copy ?? '';
		const status = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
		try {
			await navigator.clipboard.writeText(value);
			btn.querySelector('[data-copy-icon]')?.classList.add('hidden');
			btn.querySelector('[data-copy-done]')?.classList.remove('hidden');
			if (status) status.textContent = btn.dataset.copiedLabel ?? '';
			setTimeout(() => {
				btn.querySelector('[data-copy-icon]')?.classList.remove('hidden');
				btn.querySelector('[data-copy-done]')?.classList.add('hidden');
				if (status) status.textContent = '';
			}, 1800);
		} catch {
			window.location.href = `mailto:${value}`;
		}
	});
});

// Nav: add a backdrop once the page scrolls
const nav = document.querySelector<HTMLElement>('[data-nav]');
if (nav) {
	const onScroll = () => nav.classList.toggle('nav-solid', window.scrollY > 24);
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();
}

// Collage drift: each frame moves at its own speed relative to scroll
const drifters = [...document.querySelectorAll<HTMLElement>('[data-drift]')];
if (drifters.length && !reduced) {
	let raf = 0;
	const drift = () => {
		const vh = window.innerHeight;
		for (const el of drifters) {
			const rect = el.getBoundingClientRect();
			const speed = parseFloat(el.style.getPropertyValue('--speed')) || 0.1;
			// Clamped so frames never drift out of the collage's own clear zone.
			const offset = Math.max(-48, Math.min(48, (rect.top + rect.height / 2 - vh / 2) * -speed));
			el.style.setProperty('--drift', `${offset.toFixed(1)}px`);
		}
	};
	window.addEventListener(
		'scroll',
		() => {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(drift);
		},
		{ passive: true },
	);
	drift();
}
