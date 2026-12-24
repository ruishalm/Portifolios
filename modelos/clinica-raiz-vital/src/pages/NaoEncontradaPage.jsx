import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../components/Icons'
import styles from './NaoEncontradaPage.module.css'

export function NaoEncontradaPage() {
  return (
    <section className={styles.page} aria-labelledby="not-found-title">
      <h1 id="not-found-title" className={styles.title}>
        Página não encontrada
      </h1>
      <p className={styles.text}>
        O endereço acessado não corresponde a nenhuma seção da Clínica Raiz Vital. Volte para a página inicial para continuar navegando.
      </p>
      <Link to="/" className={styles.homeLink}>
        <span>Voltar para o início</span>
        <ArrowRightIcon size={17} />
      </Link>
    </section>
  )
}
