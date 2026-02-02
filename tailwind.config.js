/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'ghibli-green': '#4A7c59',
                'ghibli-sky': '#87CEEB',
                'ghibli-paper': '#F5F5DC',
            },
            fontFamily: {
                'hand': ['"Comic Sans MS"', 'cursive', 'sans-serif'], // Placeholder for handwriting font
            }
        },
    },
    plugins: [],
}
