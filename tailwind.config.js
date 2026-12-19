/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: 'var(--cream)',
        'bg-soft': 'var(--bg-soft)',
        white: 'var(--white)',
        border: 'var(--border)',
        cocoa: 'var(--cocoa)',
        'cocoa-soft': 'var(--cocoa-soft)',
        coral: 'var(--coral)',
        'coral-hover': 'var(--coral-hover)',
        'coral-deep': 'var(--coral-deep)',
        gold: 'var(--gold)',
        'gold-deep': 'var(--gold-deep)',
        mint: 'var(--mint)',
        'mint-tint': 'var(--mint-tint)',
        aqua: 'var(--aqua)',
        'aqua-tint': 'var(--aqua-tint)',
        teal: 'var(--teal)',
        cloud: 'var(--cloud)',
        error: 'var(--error)',
        'error-bg': 'var(--error-bg)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        sans: 'var(--font-sans)',
        hand: 'var(--font-hand)',
      },
      borderRadius: {
        sm: 'var(--r-sm)',
        md: 'var(--r-md)',
        lg: 'var(--r-lg)',
        pill: 'var(--r-pill)',
      },
      boxShadow: {
        soft: 'var(--shadow-sm)',
        card: 'var(--shadow-md)',
        float: 'var(--shadow-lg)',
      },
      maxWidth: {
        content: 'var(--max-w)',
      },
      transitionTimingFunction: {
        studio: 'var(--ease-studio)',
      },
      transitionDuration: {
        fast: 'var(--dur-fast)',
        base: 'var(--dur-base)',
        slow: 'var(--dur-slow)',
      },
      spacing: {
        section: 'var(--section-py-mobile)',
        'section-lg': 'var(--section-py-desktop)',
      },
    },
  },
  plugins: [],
};
