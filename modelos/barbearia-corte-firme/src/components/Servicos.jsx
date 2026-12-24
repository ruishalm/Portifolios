import { useMemo, useState } from 'react'
import { categoriasServico, servicos } from '../data/site'
import {
  IconeAlerta,
  IconeRecarregar,
  IconeRelogio,
  IconeWhatsapp,
} from './Icones'
import styles from './Servicos.module.css'

export default function Servicos({ onAbrirWhatsappDemo }) {
  const [categoriaAtiva, setCategoriaAtiva] = useState('todos')
  const [estadoLista, setEstadoLista] = useState('sucesso')

  const listaFiltrada = useMemo(() => {
    if (!Array.isArray(servicos)) return []
    if (categoriaAtiva === 'todos') return servicos
    return servicos.filter((item) => item.categoria === categoriaAtiva)
  }, [categoriaAtiva])

  const recarregarLista = () => {
    setEstadoLista('carregando')
    window.setTimeout(() => {
      setEstadoLista('sucesso')
    }, 280)
  }

  return (
    <section id="servicos" className={styles.secao} aria-labelledby="servicos-titulo">
      <div className={styles.container}>
        <div className={styles.cabecalho}>
          <div className={styles.tituloGrupo}>
            <p className={styles.eyebrow}>Tabela da cadeira</p>
            <h2 id="servicos-titulo" className={styles.titulo}>
              Serviços e valores
            </h2>
          </div>

          <div className={styles.filtros} role="group" aria-label="Filtrar serviços por categoria">
            {categoriasServico.map((cat) => {
              const ativo = categoriaAtiva === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={ativo ? styles.filtroAtivo : styles.filtroBotao}
                  aria-pressed={ativo}
                  onClick={() => setCategoriaAtiva(cat.id)}
                >
                  {cat.rotulo}
                </button>
              )
            })}
          </div>
        </div>

        {estadoLista === 'carregando' && (
          <div className={styles.menuLista} aria-busy="true" aria-label="Carregando serviços">
            {[1, 2, 3, 4].map((indice) => (
              <div key={indice} className={styles.esqueletoLinhaItem}>
                <div className={`skeleton ${styles.esqueletoTitulo}`} />
                <div className={`skeleton ${styles.esqueletoLinha}`} />
              </div>
            ))}
          </div>
        )}

        {estadoLista === 'erro' && (
          <div className={styles.estadoAlerta} role="alert">
            <div className={styles.estadoCabecalho}>
              <IconeAlerta size={20} />
              <strong>Não foi possível carregar os serviços agora.</strong>
            </div>
            <p className={styles.estadoTexto}>
              Verifique sua conexão e tente atualizar a lista novamente.
            </p>
            <button type="button" className={styles.botaoTentar} onClick={recarregarLista}>
              <IconeRecarregar size={18} />
              <span>Tentar novamente</span>
            </button>
          </div>
        )}

        {estadoLista === 'sucesso' && listaFiltrada.length === 0 && (
          <div className={styles.estadoVazio}>
            <p className={styles.estadoTexto}>Nenhum serviço encontrado nesta categoria.</p>
            <button
              type="button"
              className={styles.botaoTentar}
              onClick={() => setCategoriaAtiva('todos')}
            >
              <span>Mostrar todos os serviços</span>
            </button>
          </div>
        )}

        {estadoLista === 'sucesso' && listaFiltrada.length > 0 && (
          <ul className={styles.menuLista}>
            {listaFiltrada.map((servico) => (
              <li key={servico.id} className={styles.menuItem}>
                <div className={styles.menuTopo}>
                  <h3 className={styles.nomeServico}>{servico.nome}</h3>
                  <span className={styles.linhaPontilhada} aria-hidden="true" />
                  <span className={styles.preco}>{servico.preco}</span>
                </div>

                <div className={styles.menuBase}>
                  <div className={styles.menuMeta}>
                    <p className={styles.descricaoServico}>{servico.descricao}</p>
                    <span className={styles.duracao}>
                      <IconeRelogio size={14} />
                      <span>{servico.duracao}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    className={styles.btnAgendar}
                    onClick={(event) =>
                      onAbrirWhatsappDemo(`Serviço selecionado: ${servico.nome}`, event.currentTarget)
                    }
                  >
                    <IconeWhatsapp size={15} />
                    <span>Agendar</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
