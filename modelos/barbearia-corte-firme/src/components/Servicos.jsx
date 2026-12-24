import { useMemo, useState } from 'react'
import { categoriasServico, servicos, zapBarbearia } from '../data/site'
import {
  IconeAlerta,
  IconeNavalha,
  IconeRecarregar,
  IconeRelogio,
  IconeTesoura,
  IconeWhatsapp,
} from './Icones'
import styles from './Servicos.module.css'

function iconeCategoria(categoria) {
  if (categoria === 'barba') return <IconeNavalha size={15} />
  return <IconeTesoura size={15} />
}

export default function Servicos() {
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
            <p className={styles.eyebrow}>Menu da cadeira</p>
            <h2 id="servicos-titulo" className={styles.titulo}>
              Serviços e valores
            </h2>
            <p className={styles.subtitulo}>
              Valores demonstrativos para apresentação. Escolha um serviço para enviar mensagem já preenchida.
            </p>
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
          <div className={styles.grade} aria-busy="true" aria-label="Carregando serviços">
            {[1, 2, 3, 4].map((indice) => (
              <div key={indice} className={styles.esqueletoCard}>
                <div className={`skeleton ${styles.esqueletoTag}`} />
                <div className={`skeleton ${styles.esqueletoTitulo}`} />
                <div className={`skeleton ${styles.esqueletoLinha}`} />
                <div className={`skeleton ${styles.esqueletoRodape}`} />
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
          <ul className={styles.grade}>
            {listaFiltrada.map((servico) => (
              <li key={servico.id} className={styles.card}>
                <div className={styles.cardTopo}>
                  <span className={styles.etiquetaCategoria}>
                    {iconeCategoria(servico.categoria)}
                    <span>{servico.categoriaRotulo}</span>
                  </span>
                  <span className={styles.preco}>{servico.preco}</span>
                </div>

                <h3 className={styles.nomeServico}>{servico.nome}</h3>
                <p className={styles.descricaoServico}>{servico.descricao}</p>

                <div className={styles.cardRodape}>
                  <span className={styles.duracao}>
                    <IconeRelogio size={16} />
                    <span>{servico.duracao}</span>
                  </span>

                  <a
                    href={zapBarbearia(
                      `Olá! Gostaria de agendar o serviço ${servico.nome} da Barbearia Corte Firme.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkAgendar}
                  >
                    <IconeWhatsapp size={17} />
                    <span>Agendar</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
