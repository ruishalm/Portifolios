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
    'Olá, eu sou o Rui, o assistente exemplo deste portfólio. Posso tirar dúvidas sobre sites, agentes de IA, apps instaláveis, automações e valores. Você também pode ter um assistente igual treinado no seu negócio.',
  origem: 'local',
  fontes: [],
  sugestoes: [
    'Quero ajuda para escolher o formato',
    'Quais serviços você oferece?',
  ],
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

  useEffect(() => {
    if (aberto && inputRef.current) {
      inputRef.current.focus()
    }
  }, [aberto])

  useEffect(() => {
    if (!aberto) return
    function aoTeclar(evento) {
      if (evento.key === 'Escape') {
        setAberto(false)
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  useEffect(() => {
    if (aberto && fimRef.current) {
      fimRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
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
          sugestoes: Array.isArray(resposta.sugestoes) ? resposta.sugestoes : [],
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
  const ultimaMensagem = mensagens[mensagens.length - 1]
  const sugestoesAtuais =
    estado !== 'loading' &&
    estado !== 'error' &&
    ultimaMensagem &&
    ultimaMensagem.papel === 'assistente' &&
    Array.isArray(ultimaMensagem.sugestoes)
      ? ultimaMensagem.sugestoes
      : []
  const urlWhatsapp = montarLinkWhatsApp(
    'Olá, Rafa. Usei o assistente do site e quero conversar melhor sobre o meu projeto.',
  )

  return (
    <div className={styles.wrap}>
      {aberto && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Rui, assistente exemplo do portfólio"
          className={styles.painel}
        >
          <header className={styles.topo}>
            <div className={styles.topoInfo}>
              <h2 className={styles.topoTitulo}>Rui — Assistente exemplo</h2>
              <span className={styles.badgeOrigem}>
                {usaIaExterna ? 'IA conectada · Também à venda' : 'Base oficial · Também à venda'}
              </span>
            </div>
            <button
              type="button"
              className={styles.btnFechar}
              onClick={() => setAberto(false)}
              aria-label="Fechar conversa com o Rui"
            >
              <IconeFechar tamanho={18} />
            </button>
          </header>

          <div className={styles.corpo}>
            <div className={styles.mensagens}>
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
                <div className={styles.skeletonWrap} role="status" aria-label="Carregando resposta">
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

            {sugestoesAtuais.length > 0 && (
              <div className={styles.sugestoes} aria-label="Continuação sugerida">
                {sugestoesAtuais.map((pergunta) => (
                  <button
                    key={pergunta}
                    type="button"
                    className={styles.sugestaoBtn}
                    onClick={() => enviarPergunta(pergunta, false)}
                  >
                    {pergunta}
                  </button>
                ))}
              </div>
            )}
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
            </a>
          </div>
        </section>
      )}

      <button
        type="button"
        className={styles.fab}
        onClick={() => setAberto(!aberto)}
        aria-expanded={aberto}
      >
        {aberto ? <IconeFechar tamanho={18} /> : <IconeChat tamanho={18} />}
        <span>{aberto ? 'Fechar Rui' : 'Falar com o Rui'}</span>
      </button>
    </div>
  )
}
