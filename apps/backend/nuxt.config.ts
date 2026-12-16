export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devServer: {
        port: 3002,
    },
    runtimeConfig: {
        secretKey: process.env.SECRET_KEY,
        yookassa: {
            shopId: process.env.YOOKASSA_SHOP_ID,
            secretKey: process.env.YOOKASSA_SECRET_KEY,
        },
    },
    devtools: { enabled: true },
})
