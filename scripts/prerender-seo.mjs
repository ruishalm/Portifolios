// Pré-render de SEO do site principal, roda depois do `vite build`.
//
// O site é uma SPA de duas rotas (home e /portfolio) servida pelo
// fallback `**` do Firebase Hosting. Sem este passo, /portfolio
// entregaria o head da home e nenhuma rota teria conteúdo legível
// sem JavaScript. Aqui, a partir do dist/index.html que o Vite gerou:
//
//   1. injeta na home o JSON-LD e o conteúdo semântico sem JS;
//   2. gera dist/portfolio.html com título, descrição, canonical,
//      Open Graph, JSON-LD e conteúdo próprios da rota.
//      O firebase.json aponta /portfolio e /portfolio/ para ele,
//      antes do fallback `**`.
//
// robots.txt e sitemap.xml são arquivos reais em
// site-principal/public/ (o Vite copia para a raiz do dist) e o
// Hosting serve arquivo exato antes de qualquer rewrite, então eles
// nunca caem no fallback da SPA. Este script confere os dois e
// quebra o build se o sitemap sair do combinado: só home e
// portfólio. Protótipo de cliente sem aprovação não entra no
// sitemap, não ganha link público e não é citado aqui.
//
// O conteúdo sem JS fica dentro de #root. O app usa createRoot
// (sem hidratação), então o React troca esse conteúdo pelo app
// assim que carrega: chat, modal e tema não mudam.
//
// Uso: node scripts/prerender-seo.mjs --dist <pasta do build>
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { perfil, frentes } from '../site-principal/src/data/site.js'
import { problemas } from '../site-principal/src/data/venda.js'
import { projetosPortfolio } from '../site-principal/src/data/portfolio.js'

const URL_BASE = 'https://rafamunhozdev.web.app'
const URL_HOME = `${URL_BASE}/`
const URL_PORTFOLIO = `${URL_BASE}/portfolio`

const argDist = process.argv.indexOf('--dist')
const pastaDist = path.resolve(argDist >= 0 ? process.argv[argDist + 1] : 'dist')

function escaparHtml(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  })
}

function linkWhatsApp(mensagem) {
  return `https://wa.me/${perfil.whatsappNumero}?text=${encodeURIComponent(mensagem)}`
}

// Troca o conteúdo entre os marcadores <!--seo:nome-inicio/fim-->.
function trocarBloco(html, nome, conteudo) {
  const inicio = `<!--seo:${nome}-inicio-->`
  const fim = `<!--seo:${nome}-fim-->`
  const i = html.indexOf(inicio)
  const j = html.indexOf(fim)
  if (i < 0 || j < 0 || j < i) {
    throw new Error(`Marcadores seo:${nome} não encontrados no index.html do build.`)
  }
  return `${html.slice(0, i + inicio.length)}\n${conteudo}\n${html.slice(j)}`
}

// Troca title/meta/link marcados com data-seo="..." no index.html.
function trocarHead(html, valores) {
  let saida = html.replace(
    /(<title data-seo="titulo">)[^<]*(<\/title>)/,
    `$1${escaparHtml(valores.titulo)}$2`,
  )
  const campos = {
    descricao: valores.descricao,
    'og-titulo': valores.titulo,
    'og-descricao': valores.descricaoSocial,
    'og-url': valores.url,
    'twitter-titulo': valores.titulo,
    'twitter-descricao': valores.descricaoSocial,
  }
  for (const [campo, valor] of Object.entries(campos)) {
    const padrao = new RegExp(`(data-seo="${campo}"[^>]*?content=")[^"]*(")`, 's')
    const padraoInvertido = new RegExp(`(content=")[^"]*("[^>]*?data-seo="${campo}")`, 's')
    if (padrao.test(saida)) {
      saida = saida.replace(padrao, `$1${escaparHtml(valor)}$2`)
    } else if (padraoInvertido.test(saida)) {
      saida = saida.replace(padraoInvertido, `$1${escaparHtml(valor)}$2`)
    } else {
      throw new Error(`Meta data-seo="${campo}" não encontrada no index.html do build.`)
    }
  }
  const canonical = /(data-seo="canonical"[^>]*?href=")[^"]*(")/s
  if (!canonical.test(saida)) {
    throw new Error('Canonical data-seo="canonical" não encontrado no index.html do build.')
  }
  return saida.replace(canonical, `$1${escaparHtml(valores.url)}$2`)
}

function blocoJsonLd(dados) {
  const json = JSON.stringify(dados, null, 2).replaceAll('<', '\\u003c')
  return `    <script type="application/ld+json">\n${json}\n    </script>`
}

const pessoa = {
  '@type': 'Person',
  '@id': `${URL_BASE}/#pessoa`,
  name: perfil.nomeCompleto,
  alternateName: perfil.nome,
  url: URL_HOME,
  email: perfil.email,
  telephone: `+${perfil.whatsappNumero}`,
  jobTitle: 'Desenvolvedor de sites, sistemas e agentes de IA',
  sameAs: [perfil.github, perfil.linkedin],
}

const jsonLdHome = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${URL_BASE}/#site`,
      url: URL_HOME,
      name: perfil.nome,
      inLanguage: 'pt-BR',
      publisher: { '@id': pessoa['@id'] },
    },
    pessoa,
    {
      '@type': 'ProfessionalService',
      '@id': `${URL_BASE}/#servico`,
      name: `${perfil.nome} — Soluções para negócios`,
      url: URL_HOME,
      description:
        'Analiso o problema do seu negócio e construo a solução: site, sistema, atendente virtual ou automação, com preço aberto.',
      email: perfil.email,
      telephone: `+${perfil.whatsappNumero}`,
      founder: { '@id': pessoa['@id'] },
      makesOffer: frentes.map((frente) => ({
        '@type': 'Offer',
        name: frente.titulo,
        description: frente.resumo,
        priceCurrency: 'BRL',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'BRL',
          minPrice: frente.baseValor,
        },
      })),
    },
  ],
}

const tituloPortfolio = 'Portfólio de Rafa Munhoz — projetos que já estão no ar'
const descricaoPortfolio =
  'Projetos de Rafa Munhoz que já estão no ar: sites, sistemas, aplicativos no celular e jogos. Cliente só aparece aqui com aprovação.'

const jsonLdPortfolio = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${URL_PORTFOLIO}#pagina`,
      url: URL_PORTFOLIO,
      name: tituloPortfolio,
      description: descricaoPortfolio,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${URL_BASE}/#site` },
      about: { '@id': pessoa['@id'] },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: projetosPortfolio.length,
        itemListElement: projetosPortfolio.map((projeto, indice) => ({
          '@type': 'ListItem',
          position: indice + 1,
          item: {
            '@type': 'CreativeWork',
            name: projeto.nome,
            url: projeto.url,
            description: projeto.resumo,
          },
        })),
      },
    },
    pessoa,
  ],
}

function cabecalhoFallback() {
  return `        <header>
          <p><strong>${escaparHtml(perfil.nome)}</strong></p>
          <nav aria-label="Páginas do site">
            <a href="/">Início</a>
            <a href="/portfolio">Portfólio</a>
          </nav>
        </header>`
}

function rodapeFallback() {
  return `        <footer>
          <p>
            ${escaparHtml(perfil.nomeCompleto)} ·
            <a href="mailto:${escaparHtml(perfil.email)}">${escaparHtml(perfil.email)}</a> ·
            <a href="${escaparHtml(perfil.github)}">GitHub</a> ·
            <a href="${escaparHtml(perfil.linkedin)}">LinkedIn</a>
          </p>
        </footer>`
}

function conteudoHome() {
  const listaProblemas = problemas
    .map(
      (item) => `            <article>
              <h3>${escaparHtml(item.problema)}</h3>
              <p>${escaparHtml(item.solucao)}</p>
            </article>`,
    )
    .join('\n')
  const listaPrecos = frentes
    .map(
      (frente) =>
        `            <li><strong>${escaparHtml(frente.titulo)}</strong> a partir de ${escaparHtml(formatarMoeda(frente.baseValor))}. ${escaparHtml(frente.resumo)}</li>`,
    )
    .join('\n')
  const whatsapp = linkWhatsApp(
    'Olá, Rafa. Tenho um problema no meu negócio e quero saber o que você indica.',
  )
  return `      <div class="seo-fallback">
${cabecalhoFallback()}
        <main>
          <h1>Seu negócio tem um problema. Eu construo a solução.</h1>
          <p>Analiso seu negócio e indico o formato certo. Preço aberto antes da conversa.</p>
          <p>
            <a href="${escaparHtml(whatsapp)}">Falar no WhatsApp</a> ·
            <a href="/portfolio">Ver o portfólio</a>
          </p>
          <section aria-labelledby="seo-problemas">
            <h2 id="seo-problemas">Qual problema é o seu?</h2>
            <p>Produto certo é consequência do problema.</p>
${listaProblemas}
          </section>
          <section aria-labelledby="seo-precos">
            <h2 id="seo-precos">Quanto custa, sem chamar no privado</h2>
            <p>Valor de referência. O final depende do escopo. Manutenção inclusa pelo prazo indicado.</p>
            <ul>
${listaPrecos}
            </ul>
          </section>
          <section aria-labelledby="seo-quem">
            <h2 id="seo-quem">${escaparHtml(perfil.nomeCompleto)}</h2>
            <p>${escaparHtml(perfil.cargo)}</p>
            <p>Mais de 5 anos de sites, sistemas, aplicativos e agentes de IA. Leve, acessível, preço aberto.</p>
          </section>
        </main>
${rodapeFallback()}
      </div>`
}

function conteudoPortfolio() {
  const listaProjetos = projetosPortfolio
    .map((projeto) => {
      const detalhes = [
        projeto.problema
          ? `              <p><strong>Problema:</strong> ${escaparHtml(projeto.problema)}</p>`
          : '',
        projeto.feito
          ? `              <p><strong>O que foi feito:</strong> ${escaparHtml(projeto.feito)}</p>`
          : '',
      ]
        .filter(Boolean)
        .join('\n')
      return `            <article>
              <h2>${escaparHtml(projeto.nome)}</h2>
              <p>${escaparHtml(projeto.categoria)} · ${escaparHtml(projeto.status)}</p>
              <p>${escaparHtml(projeto.resumo)}</p>
${detalhes}
              <p><a href="${escaparHtml(projeto.url)}">Abrir projeto</a></p>
            </article>`
    })
    .join('\n')
  return `      <div class="seo-fallback">
${cabecalhoFallback()}
        <main>
          <h1>O que já está no ar</h1>
          <p>${projetosPortfolio.length} projetos no ar. Cada um com o problema que resolveu, o que foi construído e a etiqueta do que ele é. Cliente só aparece aqui com aprovação.</p>
          <p><a href="/">Quer resolver um problema do seu negócio?</a></p>
${listaProjetos}
          <p>Isso é o que já foi feito. O que dá para fazer pelo seu negócio fica na outra página.</p>
          <p><a href="/">Ver as soluções</a></p>
        </main>
${rodapeFallback()}
      </div>`
}

// robots.txt e sitemap.xml precisam existir como arquivos reais no
// dist, com o sitemap só com home e portfólio.
function conferirRobotsESitemap() {
  const caminhoRobots = path.join(pastaDist, 'robots.txt')
  const caminhoSitemap = path.join(pastaDist, 'sitemap.xml')
  if (!existsSync(caminhoRobots) || !existsSync(caminhoSitemap)) {
    throw new Error(
      'robots.txt ou sitemap.xml fora do dist. Eles moram em site-principal/public/ e o Vite copia para a raiz do build.',
    )
  }
  const robots = readFileSync(caminhoRobots, 'utf8')
  if (!robots.includes(`Sitemap: ${URL_BASE}/sitemap.xml`)) {
    throw new Error('robots.txt sem a linha do sitemap.')
  }
  const sitemap = readFileSync(caminhoSitemap, 'utf8')
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  const esperado = [URL_HOME, URL_PORTFOLIO]
  if (JSON.stringify(urls) !== JSON.stringify(esperado)) {
    throw new Error(
      `Sitemap fora do combinado. Esperado só home e portfólio, veio: ${urls.join(', ') || '(nenhuma URL)'}`,
    )
  }
}

const caminhoIndex = path.join(pastaDist, 'index.html')
if (!existsSync(caminhoIndex)) {
  throw new Error(`Build não encontrado em ${caminhoIndex}. Rode o vite build antes.`)
}
const htmlBase = readFileSync(caminhoIndex, 'utf8')

conferirRobotsESitemap()

let home = trocarBloco(htmlBase, 'jsonld', blocoJsonLd(jsonLdHome))
home = trocarBloco(home, 'conteudo', conteudoHome())
writeFileSync(caminhoIndex, home)

let portfolio = trocarHead(htmlBase, {
  titulo: tituloPortfolio,
  descricao: descricaoPortfolio,
  descricaoSocial: descricaoPortfolio,
  url: URL_PORTFOLIO,
})
portfolio = trocarBloco(portfolio, 'jsonld', blocoJsonLd(jsonLdPortfolio))
portfolio = trocarBloco(portfolio, 'conteudo', conteudoPortfolio())
writeFileSync(path.join(pastaDist, 'portfolio.html'), portfolio)

console.log(`SEO pré-renderizado em ${pastaDist}: home e portfolio.html, robots e sitemap conferidos.`)
