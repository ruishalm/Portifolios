import { useEffect, useState } from 'react'
import { listarProjetos } from '../lib/projetos.js'
import { loja } from '../data/site.js'
import styles from './Galeria.module.css'
export default function Galeria() {
  const [projetos, setProjetos] = useState(null)
  const [erro, setErro] = useState('')
  useEffect(() => { listarProjetos().then(setProjetos).catch(() => setErro('Não deu para carregar os projetos agora.')) }, [])
  return (
    <section id="projetos" className={styles.secao} aria-labelledby="projetos-titulo">
      <h2 id="projetos-titulo" className={styles.titulo}>Projetos entregues</h2>
      {erro && <p role="alert">{erro}</p>}
      {projetos === null && !erro && <p>Carregando projetos…</p>}
      {projetos?.length === 0 && (
        <p className={styles.vazio}>As fotos dos projetos entram aqui, postadas pela própria loja.
          Enquanto isso, veja o dia a dia no{' '}
          <a href={loja.instagram} target="_blank" rel="noreferrer">Instagram {loja.instagramArroba}</a>.</p>)}
      <ul className={styles.grade}>
        {projetos?.map((p) => (
          <li key={p.id} className={styles.item}>
            <figure>
              <img src={p.foto} alt={p.titulo} loading="lazy" />
              <figcaption><strong>{p.titulo}</strong>{p.ambiente ? ` — ${p.ambiente}` : ''}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
