import { IconAlert, IconBan, IconCheck, IconFlame, IconInfo } from './Icons'
import styles from './StatusBadge.module.css'

const STATUS_MAP = {
  Disponível: { tone: 'success', Icon: IconCheck },
  'Saindo do forno': { tone: 'warning', Icon: IconFlame },
  'Últimas unidades': { tone: 'info', Icon: IconAlert },
  Esgotado: { tone: 'danger', Icon: IconBan },
  Ativo: { tone: 'success', Icon: IconCheck },
  'Primeiro acesso pendente': { tone: 'warning', Icon: IconAlert },
  'Acesso restrito': { tone: 'danger', Icon: IconBan },
}

export function StatusBadge({ label, toneOverride }) {
  const config = STATUS_MAP[label] || { tone: 'info', Icon: IconInfo }
  const tone = toneOverride || config.tone
  const Icon = config.Icon

  return (
    <span className={`${styles.badge} ${styles[tone]}`}>
      <Icon size={14} />
      <span>{label}</span>
    </span>
  )
}
