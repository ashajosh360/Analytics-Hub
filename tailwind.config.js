/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'primary': '#2563EB', // Trustworthy blue - blue-600
        'primary-50': '#EFF6FF', // Light blue (50-level shade) - blue-50
        'primary-100': '#DBEAFE', // Light blue (100-level shade) - blue-100
        'primary-500': '#3B82F6', // Medium blue (500-level shade) - blue-500
        'primary-700': '#1D4ED8', // Dark blue (700-level shade) - blue-700
        'primary-900': '#1E3A8A', // Darkest blue (900-level shade) - blue-900
        
        // Secondary Colors
        'secondary': '#64748B', // Sophisticated slate - slate-500
        'secondary-50': '#F8FAFC', // Light slate (50-level shade) - slate-50
        'secondary-100': '#F1F5F9', // Light slate (100-level shade) - slate-100
        'secondary-200': '#E2E8F0', // Light slate (200-level shade) - slate-200
        'secondary-300': '#CBD5E1', // Light slate (300-level shade) - slate-300
        'secondary-400': '#94A3B8', // Medium slate (400-level shade) - slate-400
        'secondary-600': '#475569', // Dark slate (600-level shade) - slate-600
        'secondary-700': '#334155', // Dark slate (700-level shade) - slate-700
        'secondary-800': '#1E293B', // Darker slate (800-level shade) - slate-800
        'secondary-900': '#0F172A', // Darkest slate (900-level shade) - slate-900
        
        // Accent Colors
        'accent': '#F59E0B', // Attention-drawing amber - amber-500
        'accent-50': '#FFFBEB', // Light amber (50-level shade) - amber-50
        'accent-100': '#FEF3C7', // Light amber (100-level shade) - amber-100
        'accent-200': '#FDE68A', // Light amber (200-level shade) - amber-200
        'accent-300': '#FCD34D', // Light amber (300-level shade) - amber-300
        'accent-400': '#FBBF24', // Medium amber (400-level shade) - amber-400
        'accent-600': '#D97706', // Dark amber (600-level shade) - amber-600
        'accent-700': '#B45309', // Dark amber (700-level shade) - amber-700
        'accent-800': '#92400E', // Darker amber (800-level shade) - amber-800
        'accent-900': '#78350F', // Darkest amber (900-level shade) - amber-900
        
        // Background Colors
        'background': '#FAFBFC', // Subtle off-white - gray-50
        'surface': '#FFFFFF', // Pure white - white
        
        // Text Colors
        'text-primary': '#1E293B', // Deep slate - slate-800
        'text-secondary': '#64748B', // Muted slate - slate-500
        
        // Status Colors
        'success': '#10B981', // Vibrant green - emerald-500
        'success-50': '#ECFDF5', // Light green (50-level shade) - emerald-50
        'success-100': '#D1FAE5', // Light green (100-level shade) - emerald-100
        'success-200': '#A7F3D0', // Light green (200-level shade) - emerald-200
        'success-600': '#059669', // Dark green (600-level shade) - emerald-600
        'success-700': '#047857', // Dark green (700-level shade) - emerald-700
        'success-800': '#065F46', // Darker green (800-level shade) - emerald-800
        'success-900': '#064E3B', // Darkest green (900-level shade) - emerald-900
        
        'warning': '#F59E0B', // Clear amber - amber-500
        'warning-50': '#FFFBEB', // Light amber (50-level shade) - amber-50
        'warning-100': '#FEF3C7', // Light amber (100-level shade) - amber-100
        'warning-200': '#FDE68A', // Light amber (200-level shade) - amber-200
        'warning-600': '#D97706', // Dark amber (600-level shade) - amber-600
        'warning-700': '#B45309', // Dark amber (700-level shade) - amber-700
        'warning-800': '#92400E', // Darker amber (800-level shade) - amber-800
        'warning-900': '#78350F', // Darkest amber (900-level shade) - amber-900
        
        'error': '#EF4444', // Decisive red - red-500
        'error-50': '#FEF2F2', // Light red (50-level shade) - red-50
        'error-100': '#FEE2E2', // Light red (100-level shade) - red-100
        'error-200': '#FECACA', // Light red (200-level shade) - red-200
        'error-300': '#FCA5A5', // Light red (300-level shade) - red-300
        'error-400': '#F87171', // Medium red (400-level shade) - red-400
        'error-600': '#DC2626', // Dark red (600-level shade) - red-600
        'error-700': '#B91C1C', // Dark red (700-level shade) - red-700
        'error-800': '#991B1B', // Darker red (800-level shade) - red-800
        'error-900': '#7F1D1D', // Darkest red (900-level shade) - red-900
        
        // Border Colors
        'border': '#E2E8F0', // Minimal border - slate-200
        'border-light': '#F1F5F9', // Light border - slate-100
        'border-dark': '#CBD5E1', // Dark border - slate-300
      },
      fontFamily: {
        'heading': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        'body': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        'caption': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        'data': ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'elevation-1': '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
        'elevation-2': '0 2px 8px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
        'context-menu': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'skeleton-pulse': 'skeleton-pulse 1.5s ease-in-out infinite',
      },
      keyframes: {
        'skeleton-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.6' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      backdropBlur: {
        'context': '8px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
}