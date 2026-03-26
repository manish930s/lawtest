/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    orange: '#FF5722',
                    dark: '#1A1A1A',
                    light: '#F5F5F5',
                    gray: '#6B7280',
                },
                risk: {
                    high: '#EF4444',
                    medium: '#F59E0B',
                    low: '#10B981',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
