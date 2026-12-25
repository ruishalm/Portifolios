import { frentes } from '../data/site.js'
import { calcularPlanoAnual, formatarMoeda, montarLinkWhatsApp } from '../lib/whatsapp.js'
import styles from './Precos.module.css'

// Preço aberto em tabela: cada linha é um preset de site.js,
// valor = base da frente + módulos do preset. Sem simulador.
function valorDoPreset(frente, preset) {
  const porId = new Map(frente.modulos.map((modulo) => [modulo.id, modulo.valor]))
  return preset.modulos.reduce((total, id) => total + (porId.get(id) || 0), frente.baseValor)
}

export default function Precos() {
  return (
    <section id="precos" className={styles.secao} aria-labelledby="precos-titulo">
      <div className={styles.container}>
        <p className={styles.tag}>Preço aberto</p>
        <h2 id="precos-titulo" className={styles.titulo}>
          Quanto custa, sem chamar no privado
        </h2>
        <p className={styles.descricao}>
          Valores de partida por formato. Entrega única paga uma vez. Plano de 12 meses tem entrada
          menor, manutenção inclusa e total do ano abaixo do valor à vista. Escopo final a gente
          fecha na conversa.
        </p>

        {frentes.map((frente) => (
          <div key={frente.id} className={styles.bloco}>
            <h3 className={styles.frenteTitulo}>{frente.titulo}</h3>
            <div className={styles.tabelaWrap}>
              <table className={styles.tabela}>
                <thead>
                  <tr>
                    <th scope="col">Formato</th>
                    <th scope="col">Entrega única</th>
                    <th scope="col">Plano 12 meses</th>
                    <th scope="col">
                      <span className={styles.srOnly}>Conversar</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {frente.presets
                    .filter((preset) => Array.isArray(preset.modulos))
                    .map((preset) => {
                      const valor = valorDoPreset(frente, preset)
                      const plano = calcularPlanoAnual(valor)
                      const mensagem = `Olá, Rafa. Vi o formato ${preset.nome} (${frente.titulo}) por ${formatarMoeda(valor)} e quero conversar sobre o meu negócio.`
                      return (
                        <tr key={preset.id}>
                          <th scope="row" className={styles.formato}>
                            <span className={styles.formatoNome}>{preset.nome}</span>
                            <span className={styles.formatoResumo}>{preset.resumo}</span>
                          </th>
                          <td className={styles.valor}>{formatarMoeda(valor)}</td>
                          <td className={styles.valor}>
                            {formatarMoeda(plano.entrada)} + 12x {formatarMoeda(plano.mensal)}
                          </td>
                          <td>
                            <a
                              href={montarLinkWhatsApp(mensagem)}
                              target="_blank"
                              rel="noreferrer"
                              className={styles.btn}
                            >
                              Quero esse
                            </a>
                          </td>
                        </tr>
                      )
                    })}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        <p className={styles.nota}>
          Não achou seu caso na tabela? Sob medida existe em todas as frentes. Chama no WhatsApp e
          eu indico o formato pelo problema, não pelo catálogo.
        </p>
      </div>
    </section>
  )
}
