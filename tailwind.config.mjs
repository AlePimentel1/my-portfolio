/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,ts,md}'],
	theme: {
		extend: {
			colors: {
				ink: {
					950: '#050607',
					900: '#0a0d0e',
					850: '#0e1314',
					800: '#141a1b',
					700: '#1f2829',
				},
				fog: {
					50: '#f2f4f3',
					200: '#c9d0ce',
					400: '#8d9896',
					500: '#6e7977',
				},
				signal: {
					300: '#8ff5e1',
					400: '#3fe8c9',
					500: '#1ec7aa',
					900: '#06362f',
				},
			},
			fontFamily: {
				display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'sans-serif'],
				serif: ['"Instrument Serif"', 'ui-serif', 'serif'],
				sans: ['"Geist Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				mono: ['"Geist Mono Variable"', 'ui-monospace', 'monospace'],
			},
		},
	},
	plugins: [],
};
