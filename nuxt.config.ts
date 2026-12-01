// Nuxt 3 rebuild of https://horizbox.com/ — mirrored markup, stylesheets and assets.
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  nitro: { preset: 'node-server' },
  app: {
    head: {
      title: "horizbox — Custom Packaging Boxes Manufacturer | Guangzhou, China",
      htmlAttrs: { lang: 'en' },
      bodyAttrs: { class: "home wp-singular page-template-default page page-id-126 wp-theme-horizbox-lab elementor-default elementor-kit-131"},
      link: [
    { rel: 'stylesheet', href: '/horizbox/assets/0003-style.min.css' },
    { rel: 'stylesheet', href: '/horizbox/assets/0001-css2' },
    { rel: 'stylesheet', href: '/horizbox/assets/0002-site.css' },
    { rel: 'stylesheet', href: '/horizbox/assets/0004-style.css' },
    { rel: 'stylesheet', href: '/horizbox/assets/0005-blog.css' },
    { rel: 'stylesheet', href: '/horizbox/assets/inline-1.css' },
    { rel: 'stylesheet', href: '/horizbox/assets/fonts-extra.css' },
      ],
    },
  },
})
