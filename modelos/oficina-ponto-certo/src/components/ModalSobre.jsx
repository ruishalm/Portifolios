import { useEffect, useRef } from 'react'
import { siteConfig } from '../data/site.js'
import { IconArrowRight, IconClose, IconShield } from './Icons.jsx'
import styles from './ModalSobre.module.css'

export default function ModalSobre({ aberto, aoFechar }) {
  const botaoFecharRef = useRef(null)

  useEffect(() => {
    if (!aberto) return undefined
    const anterior = document.activeElement
    botaoFecharRef.current?.focus()

    function aoTeclar(e) {
      if (e.key === 'Escape') {
        aoFechar()
      }
    }
    window.addEventListener('keydown', aoTeclar)
    return () => {
      window.removeEventListener('keydown', aoTeclar)
      if (anterior && typeof anterior.focus === 'function') {
        anterior.focus()
      }
    }
  }, [aberto, aoFechar])

  if (!aberto) return null

  return (
    <div
      className={styles.overlay}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) aoFechar()
      }}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-sobre-titulo"
      >
        <div className={styles.topo}>
          <div className={styles.tituloGrupo}>
            <span className={styles.selo}>
              <IconShield size={16} />
              <span>Modelo Nível IV</span>
            </span>
            <h2 id="modal-sobre-titulo" className={styles.titulo}>
              Sobre este modelo
            </h2>
          </div>

          <button
            ref={botaoFecharRef}
            type="button"
            className={styles.fechar}
            onClick={aoFechar}
            aria-label="Fechar janela informativa"
          >
            <IconClose size={20} />
          </button>
        </div>

        <div className={styles.corpo}>
          <p className={styles.intro}>
            A <strong>Oficina Ponto Certo</strong> é um protótipo demonstrativo Nível IV de
            sistema web completo, integrando apresentação comercial, Área do Cliente e
            Painel do Funcionário no mesmo aplicativo.
          </p>

          <ul className={styles.topicos}>
            <li>
              <strong>Isolamento de dados por cliente:</strong> cada conta autenticada na
              Área do Cliente enxerga apenas os próprios veículos e ordens de serviço. Um
              segundo cliente já existe no armazenamento para comprovar que nenhum registro
              vaza entre contas.
            </li>
            <li>
              <strong>Permissões por cargo:</strong> o Painel do Funcionário trabalha com
              cargos reutilizáveis e níveis de acesso granulares para contatar clientes,
              criar postagens, apagar postagens, gerenciar equipe e editar fornecedores.
              Contas criadas com senha provisória exigem troca obrigatória no primeiro acesso.
            </li>
            <li>
              <strong>Zero erro silencioso:</strong> todas as listagens e formulários tratam
              carregamento com skeleton, estado vazio informativo, confirmação de sucesso e
              falha humana com botão para tentar novamente.
            </li>
            <li>
              <strong>Persistência local segmentada:</strong> os dados ficam salvos no
              navegador sob a chave exclusiva <code>{siteConfig.siteId}</code>, permitindo
              testar fluxos reais sem depender de backend externo.
            </li>
          </ul>
        </div>

        <div className={styles.rodape}>
          <a
            className={styles.linkPortfolio}
            href={siteConfig.urlPortfolio}
            target="_blank"
            rel="noreferrer"
          >
            <span>Ir para o portfólio de Rafa Munhoz</span>
            <IconArrowRight size={16} />
          </a>

          <button type="button" className={styles.botaoOk} onClick={aoFechar}>
            Entendi
          </button>
        </div>
      </div>
    </div>
  )
}
