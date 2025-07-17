// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     './src/**/*.{js,jsx,ts,tsx}',
//     './pages/**/*.{js,jsx,ts,tsx}',
//     './components/**/*.{js,jsx,ts,tsx}',
//     './app/**/*.{js,jsx,ts,tsx}',
//     './public/**/*.html',
//     './index.html',
//   ],
//   darkMode: 'class', // or 'media' for system preference
//   theme: {
//     extend: {
//       colors: {
//         // Custom color palette
//         primary: {
//           DEFAULT:"hsl(var(--primary))",
//           foreground:"hsl(var(--primary-foreground))",
//         },
//         secondary: {
//           50: '#fdf4ff',
//           100: '#fae8ff',
//           200: '#f5d0fe',
//           300: '#f0abfc',
//           400: '#e879f9',
//           500: '#d946ef',
//           600: '#c026d3',
//           700: '#a21caf',
//           800: '#86198f',
//           900: '#701a75',
//           950: '#4a044e',
//         },
//         accent: {
//           50: '#fef7ee',
//           100: '#fdedd3',
//           200: '#fbd6a5',
//           300: '#f8b86d',
//           400: '#f59132',
//           500: '#f37316',
//           600: '#ea580c',
//           700: '#c2410c',
//           800: '#9a3412',
//           900: '#7c2d12',
//           950: '#431407',
//         },
//         neutral: {
//           50: '#f8fafc',
//           100: '#f1f5f9',
//           200: '#e2e8f0',
//           300: '#cbd5e1',
//           400: '#94a3b8',
//           500: '#64748b',
//           600: '#475569',
//           700: '#334155',
//           800: '#1e293b',
//           900: '#0f172a',
//           950: '#020617',
//         },
//         success: '#10b981',
//         warning: '#f59e0b',
//         error: '#ef4444',
//         info: '#3b82f6',
//       },
//       fontFamily: {
//         sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
//         serif: ['Georgia', 'ui-serif', 'serif'],
//         mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
//         display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
//       },
//       fontSize: {
//         '2xs': ['0.625rem', { lineHeight: '0.75rem' }],
//         '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
//         '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
//         '5xl': ['3rem', { lineHeight: '1' }],
//         '6xl': ['3.75rem', { lineHeight: '1' }],
//         '7xl': ['4.5rem', { lineHeight: '1' }],
//         '8xl': ['6rem', { lineHeight: '1' }],
//         '9xl': ['8rem', { lineHeight: '1' }],
//       },
//       spacing: {
//         '18': '4.5rem',
//         '88': '22rem',
//         '128': '32rem',
//         '144': '36rem',
//       },
//       borderRadius: {
//         '4xl': '2rem',
//         '5xl': '2.5rem',
//       },
//       boxShadow: {
//         'inner-lg': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.2)',
//         'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
//         'glow': '0 0 20px rgba(59, 130, 246, 0.5)',
//         'glow-lg': '0 0 40px rgba(59, 130, 246, 0.6)',
//       },
//       backdropBlur: {
//         xs: '2px',
//       },
//       animation: {
//         'fade-in': 'fadeIn 0.5s ease-in-out',
//         'fade-out': 'fadeOut 0.5s ease-in-out',
//         'slide-in': 'slideIn 0.3s ease-out',
//         'slide-out': 'slideOut 0.3s ease-in',
//         'bounce-slow': 'bounce 3s infinite',
//         'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
//         'spin-slow': 'spin 3s linear infinite',
//         'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
//       },
//       keyframes: {
//         fadeIn: {
//           '0%': { opacity: '0' },
//           '100%': { opacity: '1' },
//         },
//         fadeOut: {
//           '0%': { opacity: '1' },
//           '100%': { opacity: '0' },
//         },
//         slideIn: {
//           '0%': { transform: 'translateX(-100%)' },
//           '100%': { transform: 'translateX(0)' },
//         },
//         slideOut: {
//           '0%': { transform: 'translateX(0)' },
//           '100%': { transform: 'translateX(-100%)' },
//         },
//       },
//       screens: {
//         'xs': '475px',
//         '3xl': '1600px',
//       },
//       gridTemplateColumns: {
//         '13': 'repeat(13, minmax(0, 1fr))',
//         '14': 'repeat(14, minmax(0, 1fr))',
//         '15': 'repeat(15, minmax(0, 1fr))',
//         '16': 'repeat(16, minmax(0, 1fr))',
//       },
//       aspectRatio: {
//         '4/3': '4 / 3',
//         '3/2': '3 / 2',
//         '2/3': '2 / 3',
//         '9/16': '9 / 16',
//       },
//     },
//   },
//   plugins: [
//     // Add any plugins you need here
//     // require('@tailwindcss/forms'),
//     // require('@tailwindcss/typography'),
//     // require('@tailwindcss/aspect-ratio'),
//     // require('@tailwindcss/container-queries'),
//   ],
// }


/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',   // For Next.js app directory
    './pages/**/*.{js,ts,jsx,tsx}', // For legacy pages dir
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class', // Enables dark mode using a .dark class
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4845D2',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#f0abfc',
        },
        accent: {
          DEFAULT: '#f59132',
        },
        neutral: {
          DEFAULT: '#64748b',
        },
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(59, 130, 246, 0.5)',
        'glow-lg': '0 0 40px rgba(59, 130, 246, 0.6)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
