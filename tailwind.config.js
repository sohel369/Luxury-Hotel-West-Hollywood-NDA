/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                luxury: {
                    black: '#1a1a1a',
                    charcoal: '#2d2d2d',
                    warmGrey: '#8a8680',
                    sand: '#dcd7d1',
                    champagne: '#f0ebe6',
                    ivory: '#faf8f6',
                    white: '#ffffff',
                }
            },
            fontFamily: {
                serif: ['var(--font-serif)', 'Times New Roman', 'serif'],
                sans: ['var(--font-sans)', 'Helvetica', 'Arial', 'sans-serif'],
            },
            letterSpacing: {
                'widest-xl': '0.2em',
                'editorial': '0.05em',
            },
            fontSize: {
                'display': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
                'heading': ['2.5rem', { lineHeight: '1.2' }],
                'body-lg': ['1.125rem', { lineHeight: '1.6' }],
                'body': ['1rem', { lineHeight: '1.6' }],
                'caption': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.05em' }],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-overlay': 'linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.4))',
            }
        },
    },
    plugins: [],
}
