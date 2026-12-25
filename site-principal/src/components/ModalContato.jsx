import { useEffect, useRef, useState } from 'react'
import { montarLinkEmail, montarLinkWhatsApp } from '../lib/whatsapp.js'
import { IconeEmail, IconeWhatsApp } from './Icones.jsx'
import styles from './ModalContato.module.css'

// Confirmação antes de sair do site: a pessoa lê a mensagem sugerida,
// edita se quiser e só então chama no WhatsApp ou manda e-mail.
// mensagemInicial null = fechado.
export default function ModalContato({ mensagemInicial, onFechar }) {
  const [mensagem, setMensagem] = useState('')
  const dialogoRef = useRef(null)
  const textoRef = useRef(null)

  useEffect(() => {
    const dialogo = dialogoRef.current
    if (!dialogo) return
    if (mensagemInicial !== null && !dialogo.open) {
      setMensagem(mensagemInicial)
      dialogo.showModal()
      textoRef.current?.focus()
      textoRef.current?.setSelectionRange(textoRef.current.value.length, textoRef.current.value.length)
    } else if (mensagemInicial === null && dialogo.open) {
      dialogo.close()
    }
  }, [mensagemInicial])

  return (
    <dialog
      ref={dialogoRef}
      className={styles.dialogo}
      aria-labelledby="modal-contato-titulo"
      aria-describedby="modal-contato-texto"
      onClose={onFechar}
      onClick={(evento) => {
        if (evento.target === dialogoRef.current) onFechar()
      }}
    >
      <h2 id="modal-contato-titulo" className={styles.titulo}>
        Antes de chamar
      </h2>
      <p id="modal-contato-texto" className={styles.texto}>Mensagem sugerida. Edite do seu jeito.</p>
      <label className={styles.srOnly} htmlFor="modal-contato-mensagem">
        Sua mensagem
      </label>
      <textarea
        id="modal-contato-mensagem"
        ref={textoRef}
        className={styles.caixa}
        rows={4}
        value={mensagem}
        onChange={(evento) => setMensagem(evento.target.value)}
      />
      <div className={styles.acoes}>
        <a
          className={styles.btnChamar}
          href={montarLinkWhatsApp(mensagem)}
          target="_blank"
          rel="noreferrer"
          onClick={onFechar}
          aria-label="Chamar no WhatsApp (abre em nova aba)"
        >
          <IconeWhatsApp tamanho={18} />
          <span>Chamar no WhatsApp</span>
        </a>
        <button type="button" className={styles.btnVoltar} onClick={onFechar}>
          Voltar
        </button>
      </div>
      <a className={styles.email} href={montarLinkEmail(mensagem)} onClick={onFechar}>
        <IconeEmail tamanho={15} />
        <span>Prefere e-mail? Manda a mesma mensagem</span>
      </a>
    </dialog>
  )
}
