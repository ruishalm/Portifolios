import { useEffect, useRef, useState } from 'react'
import { iaExternaConfigurada, responderAssistente } from '../lib/assistente.js'
import { montarLinkWhatsApp } from '../lib/whatsapp.js'
import {
  IconeChat,
  IconeErro,
  IconeFechar,
  IconeSetaDireita,
  IconeWhatsApp,
} from './Icones.jsx'
import styles from './AssistenteChat.module.css'

const mensagemInicial = {
  id: 'boas-vindas',
  papel: 'assistente',
  texto:
    'Sou o Rui, assistente virtual deste site. Não sou o Rafael Munhoz: respondo com a base oficial dele, sem inventar preço nem prazo. Me conta: qual é o seu negócio e onde ele trava hoje?',
  origem: 'local',
  fontes: [],
}

export default function AssistenteChat({ aberto: abertoControlado, onAlterarAberto }) {
  const [abertoInterno, setAbertoInterno] = useState(false)
  const aberto = typeof abertoControlado === 'boolean' ? abertoControlado : abertoInterno
  const setAberto = onAlterarAberto || setAbertoInterno
  const [entrada, setEntrada] = useState('')
  const [mensagens, setMensagens] = useState([mensagemInicial])
  const [estado, setEstado] = useState('idle')
  const [erroInfo, setErroInfo] = useState(null)

  const inputRef = useRef(null)
  const fimRef = useRef(null)
  const fabRef = useRef(null)

  // Fechar devolve o foco pro botao que abriu, nao cai no body.
  function fechar() {
    setAberto(false)
    requestAnimationFrame(() => fabRef.current?.focus())
  }

  useEffect(() => {
    if (aberto && inputRef.current) {
      inputRef.current.focus()
    }
  }, [aberto])

  useEffect(() => {
    if (!aberto) return
    function aoTeclar(evento) {
      if (evento.key === 'Escape') {
        fechar()
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  useEffect(() => {
    if (aberto && fimRef.current) {
      const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      fimRef.current.scrollIntoView({ behavior: menosMovimento ? 'auto' : 'smooth', block: 'end' })
    }
  }, [aberto, estado, mensagens.length])

  async function enviarPergunta(textoBruto, usarApenasLocal = false) {
    const texto = String(textoBruto || '').trim()
    if (!texto || estado === 'loading') return

    setErroInfo(null)
    if (!usarApenasLocal) {
      setEntrada('')
    }

    const historicoBase = usarApenasLocal
      ? mensagens
      : [
          ...mensagens,
          { id: `u-${Date.now()}`, papel: 'usuario', texto, origem: 'usuario', fontes: [] },
        ]

    if (!usarApenasLocal) {
      setMensagens(historicoBase)
    }

    setEstado('loading')

    try {
      const resposta = await responderAssistente(texto, historicoBase, usarApenasLocal)
      setMensagens((atuais) => [
        ...atuais,
        {
          id: `a-${Date.now()}`,
          papel: 'assistente',
          texto: resposta.texto,
          origem: resposta.origem,
          fontes: resposta.fontes,
        },
      ])
      setEstado('success')
    } catch (erro) {
      setErroInfo({
        mensagem: erro?.message || 'Não foi possível obter uma resposta agora.',
        pergunta: texto,
      })
      setEstado('error')
    }
  }

  function handleSubmit(evento) {
    evento.preventDefault()
    enviarPergunta(entrada, false)
  }

  const usaIaExterna = iaExternaConfigurada()
  // WhatsApp com o contexto da conversa, nao mensagem generica.
  const perguntasFeitas = mensagens.filter((m) => m.papel === 'usuario').slice(-3)
  const mensagemZap = perguntasFeitas.length
    ? `Olá, Rafa. Conversei com o Rui no seu site. Perguntei: ${perguntasFeitas
        .map((m) => `"${m.texto}"`)
        .join('; ')}. Quero continuar daí.`
    : 'Olá, Rafa. Usei o assistente do site e quero conversar melhor sobre o meu projeto.'
  const urlWhatsapp = montarLinkWhatsApp(mensagemZap)

  return (
    <div className={styles.wrap}>
      {aberto && (
        <section
          id="painel-rui"
          role="dialog"
          aria-modal="false"
          aria-label="Rui, assistente virtual do site"
          className={styles.painel}
        >
          <header className={styles.topo}>
            <div className={styles.topoInfo}>
              <h2 className={styles.topoTitulo}>Rui — Assistente virtual</h2>
              <span className={styles.badgeOrigem}>
                {usaIaExterna ? 'Assistente virtual · IA conectada' : 'Assistente virtual · Base oficial'}
              </span>
            </div>
            <button
              type="button"
              className={styles.btnFechar}
              onClick={fechar}
              aria-label="Fechar conversa com o Rui"
            >
              <IconeFechar tamanho={18} />
            </button>
          </header>

          <div className={styles.corpo}>
            <div className={styles.mensagens} role="log" aria-live="polite" aria-label="Conversa com o Rui">
              {mensagens.map((msg) => (
                <article
                  key={msg.id}
                  className={`${styles.bolha} ${
                    msg.papel === 'usuario' ? styles.bolhaUsuario : styles.bolhaAssistente
                  }`}
                >
                  <p className={styles.bolhaAutor}>
                    {msg.papel === 'usuario'
                      ? 'Você'
                      : msg.origem === 'ia'
                        ? 'Rui · IA'
                        : 'Rui · Base oficial'}
                  </p>
                  <p className={styles.bolhaTexto}>{msg.texto}</p>
                </article>
              ))}

              {estado === 'loading' && (
                <div className={styles.skeletonWrap} role="status">
                  <span className={styles.srOnly}>Rui está respondendo</span>
                  <span className={styles.skeletonLinha} />
                  <span className={styles.skeletonLinhaCurta} />
                </div>
              )}

              {estado === 'error' && erroInfo && (
                <div className={styles.erroBox} role="alert">
                  <p className={styles.erroTitulo}>
                    <IconeErro tamanho={16} />
                    <span>{erroInfo.mensagem}</span>
                  </p>
                  <div className={styles.erroAcoes}>
                    <button
                      type="button"
                      className={styles.btnErro}
                      onClick={() => enviarPergunta(erroInfo.pergunta, false)}
                    >
                      Tentar novamente
                    </button>
                    <button
                      type="button"
                      className={styles.btnErro}
                      onClick={() => enviarPergunta(erroInfo.pergunta, true)}
                    >
                      Consultar na base local
                    </button>
                  </div>
                </div>
              )}
              <div ref={fimRef} />
            </div>

          </div>

          <div className={styles.rodape}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <label htmlFor="campo-chat" className={styles.srOnly}>
                Sua dúvida
              </label>
              <input
                id="campo-chat"
                ref={inputRef}
                type="text"
                value={entrada}
                onChange={(e) => setEntrada(e.target.value)}
                placeholder="Digite sua dúvida..."
                maxLength={500}
                className={styles.input}
              />
              <button
                type="submit"
                className={styles.btnEnviar}
                disabled={estado === 'loading' || !entrada.trim()}
                aria-label="Enviar pergunta"
              >
                <IconeSetaDireita tamanho={18} />
              </button>
            </form>

            <a
              href={urlWhatsapp}
              target="_blank"
              rel="noreferrer"
              className={styles.linkZap}
            >
              <IconeWhatsApp tamanho={15} />
              <span>Levar dúvida para o WhatsApp</span>
              <span className={styles.srOnly}>(abre em nova aba)</span>
            </a>
          </div>
        </section>
      )}

      <button
        type="button"
        ref={fabRef}
        className={styles.fab}
        onClick={() => (aberto ? fechar() : setAberto(true))}
        aria-expanded={aberto}
        aria-controls="painel-rui"
      >
        {aberto ? <IconeFechar tamanho={18} /> : <IconeChat tamanho={18} />}
        <span>{aberto ? 'Fechar Rui' : 'Falar com o Rui'}</span>
      </button>
    </div>
  )
}
