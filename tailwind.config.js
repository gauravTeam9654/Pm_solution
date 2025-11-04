/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-lexend-deca)', ...require('tailwindcss/defaultTheme').fontFamily.sans],
                mono: ['var(--font-jetbrains-mono)', ...require('tailwindcss/defaultTheme').fontFamily.mono],
            },
            fontSize: {
                'base': ['16px', '28px'], // Your preferred base size with line-height
            },
            fontWeight: {
                'medium': '500', // Your preferred weight
            }
        },
    },
    plugins: [],
}