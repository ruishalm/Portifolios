import { barbearia, zapBarbearia } from '../data/site'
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

export default function Hero() {
  return (
    <section id="topo" className={styles.hero} aria-labelledby="hero-titulo">
      <div className={styles.container}>
        <div className={styles.conteudo}>
          <p className={styles.eyebrow}>
            <span className={styles.tracoLatao} aria-hidden="true" />
            <span>{barbearia.nome} — Centro</span>
          </p>

          <h1 id="hero-titulo" className={styles.titulo}>
            Corte preciso, barba alinhada e atendimento sem pressa.
          </h1>

          <p className={styles.descricao}>
            Tesoura, máquina e navalha com acabamento limpo, café passado na recepção e
            horário reservado direto pelo WhatsApp para você não perder tempo em fila.
          </p>

          <div className={styles.acoes}>
            <a
              href={zapBarbearia()}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.botaoPrimario}
            >
              <IconeWhatsapp size={20} />
              <span>Agendar no WhatsApp</span>
            </a>

            <a href="#servicos" className={styles.botaoSecundario}>
              <span>Ver serviços</span>
              <IconeSetaDireita size={18} />
            </a>
          </div>

          <ul className={styles.diferenciais}>
            {diferenciais.map((item) => (
              <li key={item.id} className={styles.itemDiferencial}>
                <span className={styles.iconeCheck}>
                  <IconeCheck size={16} />
                </span>
                <span>{item.texto}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className={styles.painelOficina} aria-label="Resumo rápido da barbearia">
          <div className={styles.cartaoPainel}>
            <div className={styles.topoCartao}>
              <span className={styles.seloOficina}>Oficina de estilo</span>
              <div className={styles.parIcones}>
                <IconeTesoura size={20} />
                <IconeNavalha size={20} />
              </div>
            </div>

            <div className={styles.emblemaCentral}>
              <span className={styles.monograma} aria-hidden="true">CF</span>
              <p className={styles.lema}>Precisão industrial. Ritual clássico.</p>
            </div>

            <dl className={styles.fichaRapida}>
              <div className={styles.linhaFicha}>
                <dt>
                  <IconePin size={17} />
                  <span>Endereço</span>
                </dt>
                <dd>{barbearia.endereco}</dd>
              </div>
              <div className={styles.linhaFicha}>
                <dt>
                  <IconeRelogio size={17} />
                  <span>Terça a sexta</span>
                </dt>
                <dd>09:00 às 20:00</dd>
              </div>
              <div className={styles.linhaFicha}>
                <dt>
                  <IconeRelogio size={17} />
                  <span>Sábado</span>
                </dt>
                <dd>08:30 às 18:00</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  )
}
