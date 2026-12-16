import useUserStore from "~/stores/useUserStore.ts";

export const api = $fetch.create({
    baseURL: "/api",

    onRequest({ options }) {
        if (import.meta.server) {
            const headers = useRequestHeaders(['cookie'])
            options.headers = { ...options.headers, ...headers }
        }
    },

    async onResponseError({response}) {
        if (response.status === 401 && response._data?.code === 'JWT_INVALID') {
            const nuxtApp = useNuxtApp()
            nuxtApp.runWithContext(() => {
                useUserStore().clear()
            })
        }
    },
})