// Confere o SEO do build do site principal (dist da raiz ou
// site-principal/dist). Rode depois do build:
//   npm run build && npm run teste:seo
//   npm --prefix site-principal run build && node scripts/teste-seo.mjs site-principal/dist
//
// O que ele trava: robots e sitemap reais (não caem no fallback da
// SPA), sitemap só com home e portfólio, head próprio por rota,
// canonical, JSON-LD válido e conteúdo legível sem JavaScript.
// Protótipo de cliente sem aprovação não pode aparecer no sitemap
// nem ser linkado das páginas públicas.
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pastaDist = path.resolve(process.argv[2] || path.join(raiz, 'dist'))
const URL_BASE = 'https://rafamunhozdev.web.app'

let falhas = 0
function conferir(nome, condicao) {
  if (condicao) {
    console.log(`ok - ${nome}`)
  } else {
    falhas += 1
    console.error(`FALHOU - ${nome}`)
  }
}

function lerSeExistir(caminho) {
  return existsSync(caminho) ? readFileSync(caminho, 'utf8') : null
}

function extrairJsonLd(html) {
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  if (!m) return null
  try {
    return JSON.parse(m[1])
  } catch {
    return null
  }
}

function tiposJsonLd(dados) {
  const grafo = dados?.['@graph'] || [dados]
  return grafo.map((item) => item?.['@type'])
}

const robots = lerSeExistir(path.join(pastaDist, 'robots.txt'))
conferir('robots.txt existe como arquivo real', robots !== null)
conferir('robots.txt aponta o sitemap', robots?.includes(`Sitemap: ${URL_BASE}/sitemap.xml`))
conferir('robots.txt não é o HTML da SPA', robots !== null && !robots.includes('<html'))

const sitemap = lerSeExistir(path.join(pastaDist, 'sitemap.xml'))
conferir('sitemap.xml existe como arquivo real', sitemap !== null)
conferir('sitemap.xml não é o HTML da SPA', sitemap !== null && !sitemap.includes('<html'))
const urlsSitemap = sitemap
  ? [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  : []
conferir(
  'sitemap só com home e portfólio',
  JSON.stringify(urlsSitemap) === JSON.stringify([`${URL_BASE}/`, `${URL_BASE}/portfolio`]),
)

const home = lerSeExistir(path.join(pastaDist, 'index.html'))
conferir('home existe no build', home !== null)
conferir(
  'home com título próprio',
  home?.includes('<title data-seo="titulo">Rafa Munhoz — Soluções para negócios com preço aberto</title>'),
)
conferir('home com canonical da raiz', home?.includes(`data-seo="canonical" href="${URL_BASE}/"`))
conferir('home indexável', home?.includes('<meta name="robots" content="index, follow" />'))
const jsonLdHome = home ? extrairJsonLd(home) : null
conferir('home com JSON-LD válido', jsonLdHome !== null)
conferir(
  'JSON-LD da home tem WebSite, Person e ProfessionalService',
  ['WebSite', 'Person', 'ProfessionalService'].every((tipo) =>
    tiposJsonLd(jsonLdHome).includes(tipo),
  ),
)
conferir(
  'home legível sem JavaScript, com H1 e link para o portfólio',
  home?.includes('<h1>Seu negócio tem um problema. Eu construo a solução.</h1>') &&
    home?.includes('href="/portfolio"'),
)

const portfolio = lerSeExistir(path.join(pastaDist, 'portfolio.html'))
conferir('portfolio.html pré-renderizado existe', portfolio !== null)
conferir(
  'portfólio com título próprio, diferente do da home',
  portfolio?.includes('Portfólio de Rafa Munhoz') &&
    !portfolio?.includes('<title data-seo="titulo">Rafa Munhoz — Soluções'),
)
conferir(
  'portfólio com canonical próprio',
  portfolio?.includes(`data-seo="canonical" href="${URL_BASE}/portfolio"`),
)
conferir(
  'portfólio com og:url próprio',
  portfolio?.includes(`data-seo="og-url" content="${URL_BASE}/portfolio"`),
)
const jsonLdPortfolio = portfolio ? extrairJsonLd(portfolio) : null
conferir('portfólio com JSON-LD válido', jsonLdPortfolio !== null)
conferir(
  'JSON-LD do portfólio tem CollectionPage',
  tiposJsonLd(jsonLdPortfolio).includes('CollectionPage'),
)
conferir(
  'portfólio legível sem JavaScript, com H1 próprio',
  portfolio?.includes('<h1>O que já está no ar</h1>'),
)

// Nenhuma página pública pode linkar protótipo de cliente sem
// aprovação. O slug não é escrito aqui de propósito: a conferência
// é pelo sites.json, nos itens marcados como não visíveis.
const { sites } = JSON.parse(readFileSync(path.join(raiz, 'sites.json'), 'utf8'))
for (const site of sites.filter((item) => item.visivel === false)) {
  for (const [nome, conteudo] of [
    ['robots.txt', robots],
    ['sitemap.xml', sitemap],
    ['home', home],
    ['portfólio', portfolio],
  ]) {
    conferir(`${nome} não cita o protótipo não visível`, !conteudo?.includes(site.slug))
  }
}

// O modelo com painel do funcionário é exemplo fictício com admin:
// fora do índice. Só confere quando o build completo montou ele.
const padaria = lerSeExistir(path.join(pastaDist, 'modelo-padaria-admin', 'index.html'))
if (padaria !== null) {
  conferir(
    'modelo-padaria-admin com noindex',
    padaria.includes('<meta name="robots" content="noindex, follow" />'),
  )
} else {
  console.log('pulado - modelo-padaria-admin fora deste build, noindex não conferido')
}

// Rewrites: /portfolio cai no arquivo pré-renderizado, antes do
// fallback geral. robots e sitemap não ganham rewrite porque
// arquivo exato já vence rewrite no Hosting.
const firebase = JSON.parse(readFileSync(path.join(raiz, 'firebase.json'), 'utf8'))
const rewrites = firebase.hosting.rewrites
const indicePortfolio = rewrites.findIndex((r) => r.source === '/portfolio')
const indiceFallback = rewrites.findIndex((r) => r.source === '**')
conferir(
  'rewrite /portfolio -> /portfolio.html antes do fallback',
  indicePortfolio >= 0 &&
    rewrites[indicePortfolio].destination === '/portfolio.html' &&
    indicePortfolio < indiceFallback,
)
conferir(
  'sem rewrite para robots.txt e sitemap.xml',
  !rewrites.some((r) => r.source.includes('robots') || r.source.includes('sitemap')),
)

if (falhas > 0) {
  console.error(`\n${falhas} conferência(s) de SEO falharam em ${pastaDist}.`)
  process.exit(1)
}
console.log(`\nSEO conferido em ${pastaDist}: tudo certo.`)
