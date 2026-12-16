import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    ssr: false,

    compatibilityDate: '2025-07-15',
    devServer: {
        port: 3001,
    },
    devtools: { enabled: true },
    modules: [
        '@pinia/nuxt',
        '@nuxt/image',
        '@vueuse/nuxt',
    ],
    css: [
        'swiper/css',
        'swiper/css/pagination',
        'swiper/css/navigation',
        '@fancyapps/ui/dist/fancybox/fancybox.css',
        '@nike/frontend/assets/styles/global.css',
        '@nike/frontend/assets/styles/main.scss',
        '~/assets/styles/main.scss',
    ],
    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
    app: {
        pageTransition: { name: 'page', mode: 'out-in' },
    },
    components: [
        {
            path: '@nike/frontend/components',
            pathPrefix: false,
        },
    ],
})
