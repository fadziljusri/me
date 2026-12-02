/** Per-page title, description, canonical URL and Open Graph tags. */
export function usePageSeo(options: { title: string, description?: string, path: string }) {
  const { public: config } = useRuntimeConfig()
  const description = options.description ?? config.description
  const url = new URL(options.path, config.siteUrl).href

  useSeoMeta({
    title: options.title,
    description,
    ogTitle: options.title,
    ogDescription: description,
    ogUrl: url,
    twitterTitle: options.title,
    twitterDescription: description,
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
