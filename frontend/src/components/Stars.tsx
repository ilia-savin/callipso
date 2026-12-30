import { pluralize } from '../format'

export function Stars({ count }: { count: number }) {
  return (
    <span className="stars" aria-label={`Отель ${pluralize(count, ['звезда', 'звезды', 'звёзд'])}`}>
      {'★'.repeat(count)}
    </span>
  )
}
