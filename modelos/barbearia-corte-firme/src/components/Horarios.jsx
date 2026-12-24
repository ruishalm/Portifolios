import { useMemo, useState } from 'react'
import { barbearia, horariosAtendimento } from '../data/site'
import {
  IconeAlerta,
  IconeCheck,
  IconeCopiar,
  IconePin,
  IconeRelogio,
  IconeWhatsapp,
} from './Icones'
import styles from './Horarios.module.css'

function calcularEstadoAgora() {
  const agora = new Date()
  const dia = agora.getDay()
  const minutos = agora.getHours() * 60 + agora.getMinutes()

  if (dia >= 2 && dia <= 5) {
    const aberto = minutos >= 9 * 60 && minutos < 20 * 60
    return aberto
      ? { aberto: true, rotulo: 'Aberto agora até as 20:00' }
      : { aberto: false, rotulo: 'Fechado agora — abre terça a sexta às 09:00' }
  }

  if (dia === 6) {
    const aberto = minutos >= 8 * 60 + 30 && minutos < 18 * 60
    return aberto
      ? { aberto: true, rotulo: 'Aberto agora até as 18:00' }
      : { aberto: false, rotulo: 'Fechado agora — sábado atende das 08:30 às 18:00' }
  }

  return { aberto: false, rotulo: 'Fechado hoje — retorno na terça às 09:00' }
}

export default function Horarios({ onAbrirWhatsappDemo }) {
  const statusAtual = useMemo(() => calcularEstadoAgora(), [])
  const [avisoCopia, setAvisoCopia] = useState(null)

  const copiarEndereco = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Área de transferência indisponível')
      }
      await navigator.clipboard.writeText(barbearia.endereco)
      setAvisoCopia({
        tipo: 'sucesso',
        texto: 'Endereço copiado para a área de transferência.',
      })
    } catch {
      setAvisoCopia({
        tipo: 'erro',
        texto: `Não foi possível copiar automaticamente. Anote o endereço: ${barbearia.endereco}`,
      })
    }
  }

  return (
    <section id="horarios" className={styles.secao} aria-labelledby="horarios-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <p className={styles.eyebrow}>Funcionamento e localização</p>
          <h2 id="horarios-titulo" className={styles.titulo}>
            Horários e endereço
          </h2>
        </div>

        <div className={styles.grade}>
          <div className={styles.blocoHorarios}>
            <div className={styles.topoBloco}>
              <h3 className={styles.subtituloBloco}>Horário de atendimento</h3>
              <span
                className={statusAtual.aberto ? styles.seloAberto : styles.seloFechado}
              >
                {statusAtual.aberto ? <IconeCheck size={16} /> : <IconeRelogio size={16} />}
                <span>{statusAtual.rotulo}</span>
              </span>
            </div>

            <dl className={styles.listaHorarios}>
              {horariosAtendimento.map((item) => (
                <div key={item.id} className={styles.linhaHorario}>
                  <div className={styles.diaGrupo}>
                    <dt className={styles.dias}>{item.dias}</dt>
                    <dd className={styles.observacao}>{item.observacao}</dd>
                  </div>
                  <dd className={styles.horas}>{item.horas}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.blocoEndereco}>
            <h3 className={styles.subtituloBloco}>Onde estamos</h3>

            <address className={styles.endereco}>
              <span className={styles.linhaEndereco}>
                <IconePin size={19} />
                <span>{barbearia.endereco}</span>
              </span>
              <span className={styles.referencia}>{barbearia.cidadeReferencia}</span>
              <span className={styles.telefone}>
                WhatsApp demonstrativo: {barbearia.telefoneExibicao}
              </span>
            </address>

            <div className={styles.acoesEndereco}>
              <button
                type="button"
                className={styles.botaoZap}
                onClick={(event) => onAbrirWhatsappDemo('', event.currentTarget)}
              >
                <IconeWhatsapp size={19} />
                <span>Agendar no WhatsApp</span>
              </button>

              <button
                type="button"
                className={styles.botaoCopiar}
                onClick={copiarEndereco}
              >
                <IconeCopiar size={18} />
                <span>Copiar endereço</span>
              </button>
            </div>

            {avisoCopia && (
              <p
                role="status"
                className={
                  avisoCopia.tipo === 'sucesso' ? styles.feedbackOk : styles.feedbackErro
                }
              >
                {avisoCopia.tipo === 'sucesso' ? (
                  <IconeCheck size={17} />
                ) : (
                  <IconeAlerta size={17} />
                )}
                <span>{avisoCopia.texto}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
