import { useState } from 'react'
import { problemas } from '../data/venda.js'
import { IconeChat, IconeWhatsApp } from './Icones.jsx'
import ModalContato from './ModalContato.jsx'
import Revelar from './Revelar.jsx'
import styles from './Problemas.module.css'

// Lista editorial: um problema por linha, sem cards iguais.
// Cada problema entra um por vez na rolagem, com atraso escalonado curto.
export default function Problemas({ onAbrirChat }) {
  const [mensagemModal, setMensagemModal] = useState(null)

  return (
    <section id="problemas" className={styles.secao} aria-labelledby="problemas-titulo">
      <div className={styles.container}>
        <Revelar>
          <p className={styles.tag}>Por onde começar</p>
          <h2 id="problemas-titulo" className={styles.titulo}>
            Qual problema é o seu?
          </h2>
          <p className={styles.descricao}>
            Eu analiso o negócio antes de indicar formato. Produto certo é consequência, não ponto
            de partida.
          </p>
        </Revelar>

        <div className={styles.lista}>
          {problemas.map((item, indice) => (
            <Revelar key={item.id} atraso={indice * 120}>
              <article className={styles.linha}>
                <p className={styles.numero} aria-hidden="true">
                  {String(indice + 1).padStart(2, '0')}
                </p>
                <div className={styles.conteudo}>
                  <h3 className={styles.problema}>{item.problema}</h3>
                  <p className={styles.solucao}>{item.solucao}</p>
                  {item.acao === 'chat' ? (
                    <button type="button" className={styles.btn} onClick={onAbrirChat}>
                      <IconeChat tamanho={16} />
                      <span>Conversar com o chatbot</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={styles.btn}
                      onClick={() => setMensagemModal(item.mensagemWhatsApp)}
                    >
                      <IconeWhatsApp tamanho={16} />
                      <span>É o meu caso</span>
                    </button>
                  )}
                </div>
              </article>
            </Revelar>
          ))}
        </div>
      </div>

      <ModalContato mensagemInicial={mensagemModal} onFechar={() => setMensagemModal(null)} />
    </section>
  )
}
