import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Social crawlers don't run JS and need absolute URLs, so inject these into index.html at build time.
function socialMeta(env: Record<string, string>): Plugin {
  return {
    name: 'social-meta',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = []
      const meta = (attrs: Record<string, string>) =>
        tags.push({ tag: 'meta', attrs, injectTo: 'head' })

      const siteUrl = env.VITE_SITE_URL?.trim()
      if (siteUrl) {
        meta({ property: 'og:url', content: siteUrl })
        tags.push({ tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' })
      }

      const imageUrl = env.VITE_SOCIAL_IMAGE_URL?.trim() || (
        env.VITE_SRC_IMAGE_URL && env.VITE_SRC_IMAGE_NAME_FORMAT
          ? env.VITE_SRC_IMAGE_URL + env.VITE_SRC_IMAGE_NAME_FORMAT
            .replaceAll('{vol}', '3')
            .replaceAll('{pageNum}', '1') + '?width=200'
          : ''
      )
      if (imageUrl) {
        const alt = 'Cover of Glasperlenspiel, The Sisters of Mercy fanzine'
        meta({ property: 'og:image', content: imageUrl })
        meta({ property: 'og:image:alt', content: alt })
        meta({ name: 'twitter:image', content: imageUrl })
        meta({ name: 'twitter:image:alt', content: alt })
      }

      return tags
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), socialMeta(env)],
  }
})
