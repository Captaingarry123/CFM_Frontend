/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'display': ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Design tokens (src/ui/tokens.css). Use these in all new code: bg-dx-surface, text-dx-text, ...
        dx: {
          bg: 'var(--dx-bg)',
          sidebar: 'var(--dx-sidebar)',
          surface: 'var(--dx-surface)',
          'surface-2': 'var(--dx-surface-2)',
          border: 'var(--dx-border)',
          text: 'var(--dx-text)',
          muted: 'var(--dx-text-muted)',
          brand: 'var(--dx-brand)',
          'brand-light': 'var(--dx-brand-light)',
          'brand-dark': 'var(--dx-brand-dark)',
          success: 'var(--dx-success)',
          warning: 'var(--dx-warning)',
          danger: 'var(--dx-danger)',
          info: 'var(--dx-info)',
          gold: 'var(--dx-gold)',
        },
        primary: {
          DEFAULT: '#0d1d31',  // Used by landing page as `text-primary`, `bg-primary`, etc.Matches footer color.
          50: '#e6f2ff',   // Very light pastel baby blue (5th stripe - lightest)
          100: '#b3d9ff',  // Light soft blue (4th stripe - light)
          200: '#80bfff',  // Medium vibrant blue (3rd stripe - medium)
          300: '#4da6ff',  // Vibrant blue (3rd stripe - medium vibrant)
          400: '#1a8cff',  // Deep ocean blue (2nd stripe - dark teal)
          500: '#0066cc',  // Primary blue (2nd stripe - dark ocean)
          600: '#0052a3',  // Dark teal blue (2nd stripe variant)
          700: '#003d7a',  // Deep navy (1st stripe - very dark)
          800: '#002952',  // Very dark navy (1st stripe - almost black)
          900: '#001429',  // Almost black navy (1st stripe - darkest)
        },
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        accent: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        purple: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
        // Landing page background and accent tokens
        'background-light': '#f8fafc',
        'background-dark': '#0d1d31',
        'accent-teal': '#14b8a6',
        'accent-success': '#22c55e',
        navy: 'var(--navy)',
        navy2: 'var(--navy2)',
        navy3: 'var(--navy3)',
        brand: 'var(--brand)',
        'brand-light': 'var(--brand-light)',
        'brand-dark': 'var(--brand-dark)',
        'brand-glow': 'var(--brand-glow)',
        border: 'var(--border)',
        card: 'var(--card)',
        card2: 'var(--card2)',
        text: 'var(--text)',
        text2: 'var(--text2)',
        'text-strong': 'var(--text-strong)',
        gold: 'var(--gold)',
        warn: 'var(--warn)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #001429 0%, #002952 20%, #003d7a 40%, #0052a3 60%, #0066cc 80%, #1a8cff 100%)',
        'gradient-primary-light': 'linear-gradient(135deg, #4da6ff 0%, #1a8cff 50%, #0066cc 100%)',
        'gradient-primary-soft': 'linear-gradient(135deg, #e6f2ff 0%, #b3d9ff 50%, #80bfff 100%)',
        'gradient-blue-palette': 'linear-gradient(135deg, #001429 0%, #003d7a 25%, #0066cc 50%, #80bfff 75%, #e6f2ff 100%)',
        'gradient-accent': 'linear-gradient(135deg, #14b8a6 0%, #0d9488 50%, #0f766e 100%)',
        'gradient-purple': 'linear-gradient(135deg, #a855f7 0%, #9333ea 50%, #7e22ce 100%)',
        'gradient-success': 'linear-gradient(135deg, #22c55e 0%, #16a34a 50%, #15803d 100%)',
        'gradient-warm': 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
        'gradient-soft': 'linear-gradient(135deg, #e6f2ff 0%, #b3d9ff 50%, #80bfff 100%)',
        'gradient-ocean': 'linear-gradient(135deg, #001429 0%, #002952 25%, #003d7a 50%, #0052a3 75%, #0066cc 100%)',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 20px -2px rgba(0, 0, 0, 0.1), 0 2px 8px -2px rgba(0, 0, 0, 0.06)',
        'strong': '0 10px 30px -5px rgba(0, 0, 0, 0.15), 0 4px 12px -2px rgba(0, 0, 0, 0.1)',
        'glow-primary': '0 0 20px rgba(0, 102, 204, 0.4)',
        'glow-primary-soft': '0 0 15px rgba(77, 166, 255, 0.3)',
        'glow-accent': '0 0 20px rgba(20, 184, 166, 0.3)',
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.3)',
        'blue-soft': '0 4px 14px 0 rgba(0, 102, 204, 0.15)',
        'blue-medium': '0 6px 20px 0 rgba(0, 102, 204, 0.25)',
      }
    },
  },
  plugins: [],
}
