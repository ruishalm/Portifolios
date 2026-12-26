// Build de apresentação: monta cada protótipo do sites.json em dist/<slug>/
// com base /<slug>/, pra publicar tudo num Hosting só:
//   rafamunhozdev.web.app/nosso-lar-moveis/
// A raiz dist/index.html é um índice simples dos protótipos até o site
// principal do Rafa existir (aí ele toma a raiz e este índice sai).
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { sites } = JSON.parse(readFileSync(path.join(raiz, 'sites.json'), 'utf8'))

// .env da raiz vale pra todos os protótipos (config do projeto único).
// Sem .env, cada site builda em modo demonstração.
const env = { ...process.env }
const envPath = path.join(raiz, '.env')
if (existsSync(envPath)) {
  for (const linha of readFileSync(envPath, 'utf8').split('\n')) {
    const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
    if (m && m[2]) env[m[1]] = m[2]
  }
}

const usaShell = process.platform === 'win32'
const npmCmd = usaShell ? 'npm.cmd' : 'npm'
const npxCmd = usaShell ? 'npx.cmd' : 'npx'

rmSync(path.join(raiz, 'dist'), { recursive: true, force: true })
mkdirSync(path.join(raiz, 'dist'), { recursive: true })

const pastaPrincipal = path.join(raiz, 'site-principal')
const temSitePrincipal = existsSync(path.join(pastaPrincipal, 'package.json'))

if (temSitePrincipal) {
  console.log('\n== Site principal -> /')
  if (!existsSync(path.join(pastaPrincipal, 'node_modules'))) {
    execFileSync(npmCmd, ['install'], { cwd: pastaPrincipal, stdio: 'inherit', env, shell: usaShell })
  }
  execFileSync(npxCmd, ['vite', 'build',
    '--base', '/',
    '--outDir', path.join(raiz, 'dist'),
    '--emptyOutDir',
  ], { cwd: pastaPrincipal, stdio: 'inherit', env, shell: usaShell })
  // SEO: head e conteúdo próprios de home e /portfolio, com robots
  // e sitemap conferidos. Roda antes dos protótipos, que só escrevem
  // nas subpastas deles.
  execFileSync(process.execPath, [
    path.join(raiz, 'scripts', 'prerender-seo.mjs'),
    '--dist', path.join(raiz, 'dist'),
  ], { cwd: raiz, stdio: 'inherit', env })
}

for (const s of sites) {
  const pasta = path.join(raiz, s.pasta)
  console.log(`\n== ${s.nome} -> /${s.slug}/`)
  if (!existsSync(path.join(pasta, 'node_modules'))) {
    execFileSync(npmCmd, ['install'], { cwd: pasta, stdio: 'inherit', env, shell: usaShell })
  }
  execFileSync(npxCmd, ['vite', 'build',
    '--base', `/${s.slug}/`,
    '--outDir', path.join(raiz, 'dist', s.slug),
    '--emptyOutDir',
  ], { cwd: pasta, stdio: 'inherit', env, shell: usaShell })
}

if (!temSitePrincipal) {
  const itens = sites
    .filter((s) => s.visivel !== false)
    .map((s) => `      <li><a href="/${s.slug}/">${s.nome}</a> <small>${s.categoria}</small></li>`)
    .join('\n')
  writeFileSync(path.join(raiz, 'dist', 'index.html'), `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Rafa Munhoz — protótipos</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 3rem auto; max-width: 40rem; padding: 0 1rem; }
      li { margin: .6rem 0; } small { color: #666; }
    </style>
  </head>
  <body>
    <h1>Rafa Munhoz</h1>
    <p>Protótipos funcionais em apresentação:</p>
    <ul>
${itens}
    </ul>
  </body>
</html>
`)
}
console.log('\nPronto: dist/ com', sites.length, 'protótipo(s)' + (temSitePrincipal ? ' + site principal na raiz.' : ' + índice na raiz.'))
