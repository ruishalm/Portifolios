import { useEffect, useRef, useState } from 'react'
import { frentes } from '../data/site.js'
import { calcularPlanoAnual, formatarMoeda } from '../lib/whatsapp.js'
import { IconeChevron, IconeWhatsApp } from './Icones.jsx'
import ModalContato from './ModalContato.jsx'
import styles from './Precos.module.css'

// Preço de referência por escopo, em acordeões por frente.
// Valor = base da frente + módulos do preset. Sem simulador.
function valorDoPreset(frente, preset) {
  const porId = new Map(frente.modulos.map((modulo) => [modulo.id, modulo.valor]))
  return preset.modulos.reduce((total, id) => total + (porId.get(id) || 0), frente.baseValor)
}

export default function Precos() {
  const [abertas, setAbertas] = useState([])
  const [mensagemModal, setMensagemModal] = useState(null)
  const secaoRef = useRef(null)
  const jaAbriuNaRolagem = useRef(false)

  // Primeiro acordeão abre ao entrar na tela, pra pessoa ver que abre.
  useEffect(() => {
    const secao = secaoRef.current
    if (!secao || typeof IntersectionObserver === 'undefined') return undefined
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((entrada) => entrada.isIntersecting) && !jaAbriuNaRolagem.current) {
          jaAbriuNaRolagem.current = true
          setAbertas((atuais) => (atuais.length ? atuais : [frentes[0].id]))
          observador.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observador.observe(secao)
    return () => observador.disconnect()
  }, [])

  function alternar(frenteId) {
    jaAbriuNaRolagem.current = true
    setAbertas((atuais) =>
      atuais.includes(frenteId)
        ? atuais.filter((id) => id !== frenteId)
        : [...atuais, frenteId],
    )
  }

  return (
    <section
      id="precos"
      ref={secaoRef}
      className={styles.secao}
      aria-labelledby="precos-titulo"
    >
      <div className={styles.container}>
        <p className={styles.tag}>Preço aberto</p>
        <h2 id="precos-titulo" className={styles.titulo}>
          Quanto custa, sem chamar no privado
        </h2>
        <p className={styles.descricao}>
          Valor de referência, o final depende do escopo do seu negócio. Entrega única paga uma
          vez. Plano de 12 meses tem entrada menor e manutenção inclusa.
        </p>

        {frentes.map((frente) => {
          const aberta = abertas.includes(frente.id)
          const painelId = `precos-painel-${frente.id}`
          return (
            <div key={frente.id} className={styles.bloco}>
              <h3 className={styles.frenteTitulo}>
                <button
                  type="button"
                  className={styles.acordeaoBtn}
                  aria-expanded={aberta}
                  aria-controls={painelId}
                  onClick={() => alternar(frente.id)}
                >
                  <span>{frente.titulo}</span>
                  <span className={aberta ? styles.chevronAberto : styles.chevron}>
                    <IconeChevron tamanho={20} />
                  </span>
                </button>
              </h3>
              <div
                id={painelId}
                role="region"
                aria-label={frente.titulo}
                className={aberta ? styles.painelAberto : styles.painel}
                inert={!aberta}
              >
                <div className={styles.painelInterno}>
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
                            const mensagem = `Olá, Rafa. Vi o formato ${preset.nome} (${frente.titulo}) a partir de ${formatarMoeda(valor)} e quero conversar sobre o escopo do meu negócio.`
                            return (
                              <tr key={preset.id}>
                                <th scope="row" className={styles.formato}>
                                  <span className={styles.formatoNome}>{preset.nome}</span>
                                  <span className={styles.formatoResumo}>{preset.resumo}</span>
                                </th>
                                <td className={styles.valor}>
                                  <span className={styles.aPartirDe}>a partir de</span>
                                  {formatarMoeda(valor)}
                                </td>
                                <td className={styles.valor}>
                                  <span className={styles.aPartirDe}>a partir de</span>
                                  {formatarMoeda(plano.entrada)} + 12x{' '}
                                  {formatarMoeda(plano.mensal)}
                                </td>
                                <td>
                                  <button
                                    type="button"
                                    className={styles.btn}
                                    onClick={() => setMensagemModal(mensagem)}
                                  >
                                    <IconeWhatsApp tamanho={15} />
                                    <span>Quero esse</span>
                                  </button>
                                </td>
                              </tr>
                            )
                          })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        <p className={styles.nota}>
          Não achou seu caso? Sob medida existe em todas as frentes. Chama e eu indico o formato
          pelo problema, não pelo catálogo.
        </p>
      </div>

      <ModalContato mensagemInicial={mensagemModal} onFechar={() => setMensagemModal(null)} />
    </section>
  )
}
