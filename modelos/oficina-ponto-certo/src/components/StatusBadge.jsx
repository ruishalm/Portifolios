import {
  IconBellCheck,
  IconCheckCircle,
  IconPackage,
  IconSearch,
} from './Icons.jsx'
import styles from './StatusBadge.module.css'

const MAPA_STATUS = {
  'Em análise': {
    classe: styles.analise,
    Icone: IconSearch,
  },
  'Aguardando peça': {
    classe: styles.peca,
    Icone: IconPackage,
  },
  'Pronto para retirada': {
    classe: styles.retirada,
    Icone: IconBellCheck,
  },
  Concluído: {
    classe: styles.concluido,
    Icone: IconCheckCircle,
  },
}

export default function StatusBadge({ status }) {
  const config = MAPA_STATUS[status] || MAPA_STATUS['Em análise']
  const { classe, Icone } = config

  return (
    <span className={`${styles.badge} ${classe}`}>
      <Icone size={15} />
      <span>{status}</span>
    </span>
  )
}
