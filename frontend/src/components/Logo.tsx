/** CC monogram in a hexagon plus the wordmark, as on the agency's sign. */
export function Logo() {
  return (
    <span className="logo">
      <svg className="logo__mark" viewBox="0 0 64 64" aria-hidden="true">
        <polygon
          points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
          fill="#fffdf9"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="M41 22.5 A13 13 0 1 0 41 41.5"
          fill="none"
          stroke="#b08a48"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M38 28 A6 6 0 1 0 38 36"
          fill="none"
          stroke="#b08a48"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="logo__text">
        <span className="logo__name">Callipso</span>
        <span className="logo__club">club</span>
      </span>
    </span>
  )
}
