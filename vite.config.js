import { fileURLToPath } from 'node:url'
import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { spriteMarca } from './src/bio/marca.js'

const caminho = (p) => fileURLToPath(new URL(p, import.meta.url))

// Endereço público do site, para o link de /bio aparecer com imagem ao ser compartilhado.
// Na Vercel vem sozinho do domínio de produção do projeto; VITE_SITE_URL troca, se preciso.
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL
const SITE = (process.env.VITE_SITE_URL || (dominio ? `https://${dominio}` : '')).replace(/\/+$/, '')

// Biolink (/bio): página própria e leve. No build o HTML já sai desenhado com os dados
// embutidos, então ele aparece (e os links funcionam) antes de o JavaScript carregar.
function biolink() {
  let build = false
  const abrirSemBarra = (server) => {
    server.middlewares.use((req, _res, next) => {
      if (/^\/bio(?=\?|$)/.test(req.url || '')) req.url = req.url.replace('/bio', '/bio/')
      next()
    })
  }
  return {
    name: 'clinica-galvao-biolink',
    configResolved(config) {
      build = config.command === 'build'
    },
    configureServer: abrirSemBarra,
    configurePreviewServer: abrirSemBarra,
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        if (!ctx.path.startsWith('/bio/')) return html
        const pagina = html.replaceAll('%SITE%', SITE).replace('<!--marca-->', () => spriteMarca)
        if (!build) return pagina
        const servidor = await createServer({
          configFile: false,
          root: caminho('.'),
          logLevel: 'error',
          appType: 'custom',
          plugins: [react()],
          server: { middlewareMode: true, hmr: false, ws: false },
          optimizeDeps: { noDiscovery: true },
        })
        try {
          const { render } = await servidor.ssrLoadModule('/src/bio/prerender.jsx')
          const app = render()
          return pagina.replace('<!--app-->', () => app)
        } finally {
          await servidor.close()
        }
      },
    },
  }
}

// Coloca o CSS do biolink dentro do próprio HTML: nenhum arquivo segura a primeira pintura.
const biolinkCssNoHtml = {
  name: 'clinica-galvao-biolink-css',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      if (!ctx.path.startsWith('/bio/')) return html
      return html.replace(/<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/g, (tag, arquivo) => {
        const css = ctx.bundle?.[arquivo]?.source
        return css ? `<style>${css}</style>` : tag
      })
    },
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), biolink(), biolinkCssNoHtml],
  server: {
    port: 3000,
    open: true
  },
  build: {
    // Miniaturas do biolink como arquivo, para não inchar o HTML e o JavaScript de /bio.
    assetsInlineLimit: (arquivo) => (arquivo.replaceAll('\\', '/').includes('/src/bio/') ? false : undefined),
    rollupOptions: {
      input: {
        main: caminho('./index.html'),
        bio: caminho('./bio/index.html'),
      },
    },
  },
})
