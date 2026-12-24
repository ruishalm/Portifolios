import { barbearia } from '../data/site'
import {
  IconeCheck,
  IconeNavalha,
  IconePin,
  IconeRelogio,
  IconeSetaDireita,
  IconeTesoura,
  IconeWhatsapp,
} from './Icones'
import styles from './Hero.module.css'

const diferenciais = [
  { id: 'horario', texto: 'Atendimento com hora marcada' },
  { id: 'toalha', texto: 'Toalha quente na navalha' },
  { id: 'preco', texto: 'Preços claros sem surpresa' },
]

export default function Hero({ onAbrirWhatsappDemo }) {
  return (
    <section id="topo" className={styles.hero} aria-labelledby="hero-titulo">
      <div className={styles.moldura}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>
            <span className={styles.tracoLatao} aria-hidden="true" />
            <IconeTesoura size={16} />
            <span>{barbearia.nome} · Barbearia Clássica</span>
            <IconeNavalha size={16} />
            <span className={styles.tracoLatao} aria-hidden="true" />
          </p>

          <h1 id="hero-titulo" className={styles.titulo}>
            Corte preciso, barba alinhada e atendimento sem pressa.
          </h1>

          <p className={styles.descricao}>
            Tesoura, máquina e navalha com acabamento limpo e horário marcado direto no WhatsApp.
          </p>

          <div className={styles.acoes}>
            <button
              type="button"
              className={styles.botaoPrimario}
              onClick={(event) => onAbrirWhatsappDemo('', event.currentTarget)}
            >
              <IconeWhatsapp size={20} />
              <span>Agendar no WhatsApp</span>
            </button>

            <a href="#servicos" className={styles.botaoSecundario}>
              <span>Ver serviços</span>
              <IconeSetaDireita size={18} />
            </a>
          </div>

          <ul className={styles.diferenciais}>
            {diferenciais.map((item) => (
              <li key={item.id} className={styles.itemDiferencial}>
                <span className={styles.iconeCheck}>
                  <IconeCheck size={14} />
                </span>
                <span>{item.texto}</span>
              </li>
            ))}
          </ul>

          <dl className={styles.faixaInfo} aria-label="Endereço e horários da barbearia">
            <div className={styles.colunaInfo}>
              <dt>
                <IconePin size={15} />
                <span>Endereço</span>
              </dt>
              <dd>{barbearia.endereco}</dd>
            </div>
            <div className={styles.colunaInfo}>
              <dt>
                <IconeRelogio size={15} />
                <span>Terça a sexta</span>
              </dt>
              <dd>09:00 às 20:00</dd>
            </div>
            <div className={styles.colunaInfo}>
              <dt>
                <IconeRelogio size={15} />
                <span>Sábado</span>
              </dt>
              <dd>08:30 às 18:00</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
