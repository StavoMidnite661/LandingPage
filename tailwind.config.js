/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        display: ['Sohne', 'Manrope', 'Inter', 'sans-serif'],
        body: ['Inter', 'Helvetica Neue', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        // SOVEREIGN MONOCHROME PRECISION - 95% Grayscale Foundation
        charcoal: {
          950: '#0D0D0D',
          900: '#1A1A1A',
          800: '#2D2D2D',
          700: '#404040',
        },
        gray: {
          500: '#737373',
          400: '#A3A3A3',
        },
        platinum: {
          200: '#E5E5E5',
          100: '#F5F5F5',
          50: '#FAFAFA',
        },
        // SOVEREIGN ACCENT - 5% Usage Only (Deep Teal)
        teal: {
          700: '#147878',
          600: '#0A5F5F',
          500: '#0D7373',
        },
        // BACKGROUND LAYERS (3-Layer System)
        background: {
          page: '#0D0D0D',
          surface: '#1A1A1A', 
          elevated: '#2D2D2D',
        },
        // SEMANTIC COLORS (Dark variants for monochrome system)
        semantic: {
          success: '#166534',
          warning: '#854D0E',
          error: '#991B1B',
        },
        // BORDERS (1px Hairlines)
        border: {
          subtle: '#404040',
          medium: '#737373',
          strong: '#A3A3A3',
          accent: '#0A5F5F',
        },
        // Maintain shadcn compatibility
        input: '#1A1A1A',
        ring: '#0A5F5F',
        foreground: '#FAFAFA',
        secondary: {
          DEFAULT: '#1A1A1A',
          foreground: '#A3A3A3',
        },
        destructive: {
          DEFAULT: '#991B1B',
          foreground: '#FAFAFA',
        },
        muted: {
          DEFAULT: '#2D2D2D',
          foreground: '#A3A3A3',
        },
        accent: {
          DEFAULT: '#0A5F5F',
          foreground: '#FAFAFA',
        },
        popover: {
          DEFAULT: '#1A1A1A',
          foreground: '#FAFAFA',
        },
        card: {
          DEFAULT: '#1A1A1A',
          foreground: '#FAFAFA',
        },
      },
      // ARCHITECTURAL TYPOGRAPHY SCALES (Optimized for Balance)
      fontSize: {
        'display-hero': '7.5rem',    // 120px - Hero only (reduced from 192px)
        'display-1': '4.5rem',       // 72px - Section headlines (reduced from 128px)
        'display-2': '3.5rem',       // 56px - Sub-headlines (reduced from 96px)
        'heading-1': '2.5rem',       // 40px - Card titles (reduced from 64px)
        'heading-2': '2rem',         // 32px - Subsection headers (reduced from 48px)
        'heading-3': '1.5rem',       // 24px - Component headers
        'body-large': '1.25rem',     // 20px - Lead paragraphs
        'body': '1rem',              // 16px - Standard text
        'body-small': '0.875rem',    // 14px - Captions
        'caption': '0.75rem',        // 12px - Labels
        // Maintain standard sizes
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.25rem',
        xl: '1.5rem',
        '2xl': '2rem',
        '3xl': '2.5rem',
        '4xl': '3rem',
        '5xl': '4rem',
        '6xl': '5rem',
      },
      lineHeight: {
        hero: '0.95',
        display: '1.0',
        tight: '1.2',
        snug: '1.3',
        normal: '1.4',
        relaxed: '1.6',
      },
      letterSpacing: {
        'extra-tight': '-0.04em',
        tight: '-0.03em',
        medium: '-0.02em',
        slight: '-0.01em',
        normal: '0',
        wide: '0.01em',
        wider: '0.02em',
      },
      // ARCHITECTURAL SPACING (8pt Grid)
      spacing: {
        '1': '4px',
        '2': '8px', 
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
        '32': '128px',
        '40': '160px',
        '48': '192px',
        // Keep some standard sizes
        '0.5': '0.5rem',
        '1.5': '1.5rem',
        '2.5': '2.5rem',
        '3.5': '3.5rem',
      },
      // SURGICAL PRECISION - Sharp Corners
      borderRadius: {
        none: '0px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        full: '9999px',
      },
      // REMOVE ALL SHADOWS - Use borders only for depth
      boxShadow: {
        none: 'none',
      },
      // MICRO-MOVEMENTS ONLY
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'micro-bounce': 'microBounce 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        microBounce: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-1px)' },
        },
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
