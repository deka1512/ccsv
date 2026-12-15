export default defineNuxtConfig({
  compatibilityDate: '2026-12-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Communauté Chrétienne Souffle de Vie | Kinshasa',
      meta: [
        {
          name: 'description',
          content: 'Parler de Jésus-Christ et gagner les âmes. Découvrez la Communauté Chrétienne Souffle de Vie à Kinshasa.'
        },
        { name: 'theme-color', content: '#172B4D' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Communauté Chrétienne Souffle de Vie' },
        {
          property: 'og:description',
          content: 'Gagner les âmes, réussir sa vie et être utile aux autres.'
        }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap'
        }
      ]
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/']
    }
  },
  typescript: {
    strict: true,
    typeCheck: true
  }
})
