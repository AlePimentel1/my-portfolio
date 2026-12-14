// Renders the CV pages (/cv, /es/cv) to PDF with headless Chrome.
// Usage: npm run build && npm run cv   (needs Google Chrome installed; set CHROME_PATH to override)
import { spawn, execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const chrome =
	process.env.CHROME_PATH ??
	['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => existsSync(p));
if (!chrome) {
	console.error('Chrome not found. Set CHROME_PATH to a Chrome or Chromium binary.');
	process.exit(1);
}

const port = 4399;
const server = spawn('npx', ['astro', 'preview', '--port', String(port)], { stdio: 'ignore' });
const wait = async () => {
	for (let i = 0; i < 60; i++) {
		try {
			const res = await fetch(`http://localhost:${port}/cv/`);
			if (res.ok) return;
		} catch {}
		await new Promise((r) => setTimeout(r, 500));
	}
	throw new Error('Preview server did not start');
};

try {
	await wait();
	for (const lang of ['es', 'en']) {
		const out = resolve(`public/assets/cv/Alessandro-Pimentel-CV-${lang}.pdf`);
		execFileSync(chrome, [
			'--headless=new',
			'--disable-gpu',
			'--no-pdf-header-footer',
			'--virtual-time-budget=4000',
			`--print-to-pdf=${out}`,
			lang === 'es' ? `http://localhost:${port}/es/cv/` : `http://localhost:${port}/cv/`,
		], { stdio: 'ignore' });
		console.log(`CV written: ${out}`);
	}
} finally {
	server.kill();
}
