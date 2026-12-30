import { useI18n } from '../i18n'

export function Stars({ count }: { count: number }) {
  const { t } = useI18n()
  return (
    <span className="stars" aria-label={t.count.stars(count)}>
      {'★'.repeat(count)}
    </span>
  )
}
