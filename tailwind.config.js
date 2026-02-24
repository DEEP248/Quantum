/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                quantum: {
                    50: '#f3e8ff',
                    100: '#e4ccff',
                    200: '#c994ff',
                    300: '#ad5cff',
                    400: '#9333ea',
                    500: '#7c22d4',
                    600: '#6618a8',
                    700: '#4f117d',
                    800: '#380b52',
                    900: '#210627',
                    950: '#0d0114',
                },
                electric: {
                    50: '#e6f5ff',
                    100: '#b3e0ff',
                    200: '#80ccff',
                    300: '#4db8ff',
                    400: '#1aa3ff',
                    500: '#0088e6',
                    600: '#006bb3',
                    700: '#004e80',
                    800: '#00314d',
                    900: '#00141a',
                },
                neon: {
                    violet: '#b44aff',
                    blue: '#00d4ff',
                    pink: '#ff2d95',
                    green: '#00ff88',
                },
                surface: {
                    dark: '#06060e',
                    card: 'rgba(15, 15, 35, 0.6)',
                    glass: 'rgba(255, 255, 255, 0.05)',
                },
            },
            fontFamily: {
                display: ['Outfit', 'sans-serif'],
                body: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            animation: {
                'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
                'gradient-shift': 'gradient-shift 8s ease infinite',
            },
            keyframes: {
                'glow-pulse': {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(180, 74, 255, 0.3)' },
                    '50%': { boxShadow: '0 0 40px rgba(180, 74, 255, 0.6), 0 0 80px rgba(0, 212, 255, 0.3)' },
                },
                'float': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'shimmer': {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                'gradient-shift': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
            boxShadow: {
                'neon-violet': '0 0 15px rgba(180, 74, 255, 0.5), 0 0 45px rgba(180, 74, 255, 0.2)',
                'neon-blue': '0 0 15px rgba(0, 212, 255, 0.5), 0 0 45px rgba(0, 212, 255, 0.2)',
                'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
            },
        },
    },
    plugins: [],
};
