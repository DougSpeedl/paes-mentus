const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Ícones dos diferenciais: desenho cheio em vinho e creme, para ficar sobre a mancha mostarda. */
const ink = { fill: 'none', stroke: 'var(--wine-deep)', strokeWidth: 2.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const paper = { ...ink, fill: 'var(--white)' }
const solid = { ...ink, fill: 'var(--wine)' }

export function ValueIcon({ name }: { name: string }) {
  switch (name) {
    case 'home':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path {...paper} d="M42 21V11h6v15" />
          <path {...paper} d="M14 28h36v26H14z" />
          <path {...solid} d="M7 31 32 10l25 21" />
          <path {...solid} d="M27 54V42a5 5 0 0 1 10 0v12" />
          <path {...ink} d="M18 36h6v6h-6zM40 36h6v6h-6z" />
          <path fill="var(--white)" d="M32 37.5c-1.2-2.6-5-2-5 .8 0 2.3 3 4 5 5.4 2-1.4 5-3.1 5-5.4 0-2.8-3.8-3.4-5-.8Z" transform="translate(0 -12)" />
        </svg>
      )
    case 'truck':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path {...ink} d="M3 25h8M1 32h10M4 39h7" />
          <path {...paper} d="M14 17h28v27H14z" />
          <path {...paper} d="M42 25h9l7 9v10H42z" />
          <path {...solid} d="M45 28h4.5l4.5 6h-9z" />
          <path {...solid} d="M20 36c0-6 4-10 8-10s8 4 8 10z" />
          <path stroke="var(--white)" strokeWidth={1.8} strokeLinecap="round" d="M25 30l2 3M29 29.5l2 3" />
          <circle {...solid} cx="23" cy="46" r="5.5" />
          <circle {...solid} cx="50" cy="46" r="5.5" />
          <circle fill="var(--white)" cx="23" cy="46" r="1.8" />
          <circle fill="var(--white)" cx="50" cy="46" r="1.8" />
        </svg>
      )
    case 'gear':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path {...paper} d="M39.7 23.4L44.8 24.9L44.8 31.1L39.7 32.6L39.0 34.5L41.4 39.1L37.1 43.4L32.5 41.0L30.6 41.7L29.1 46.8L22.9 46.8L21.4 41.7L19.5 41.0L14.9 43.4L10.6 39.1L13.0 34.5L12.3 32.6L7.2 31.1L7.2 24.9L12.3 23.4L13.0 21.5L10.6 16.9L14.9 12.6L19.5 15.0L21.4 14.3L22.9 9.2L29.1 9.2L30.6 14.3L32.5 15.0L37.1 12.6L41.4 16.9L39.0 21.5Z" />
          <circle {...solid} cx="26" cy="28" r="6.5" />
          <circle fill="var(--white)" cx="26" cy="28" r="2.2" />
          <path {...solid} d="M52.8 42.9L56.3 43.7L56.3 48.3L52.8 49.1L52.1 50.3L53.1 53.8L49.2 56.0L46.7 53.5L45.3 53.5L42.8 56.0L38.9 53.8L39.9 50.3L39.2 49.1L35.7 48.3L35.7 43.7L39.2 42.9L39.9 41.7L38.9 38.2L42.8 36.0L45.3 38.5L46.7 38.5L49.2 36.0L53.1 38.2L52.1 41.7Z" />
          <circle fill="var(--white)" cx="46" cy="46" r="3" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path {...paper} d="M9 31c0-11 10-19 23-19s23 8 23 19z" />
          <g fill="var(--wine)">
            <ellipse cx="22" cy="22" rx="1.6" ry="2.6" transform="rotate(-30 22 22)" />
            <ellipse cx="31" cy="18" rx="1.6" ry="2.6" transform="rotate(10 31 18)" />
            <ellipse cx="40" cy="21" rx="1.6" ry="2.6" transform="rotate(35 40 21)" />
            <ellipse cx="30" cy="26" rx="1.6" ry="2.6" transform="rotate(-15 30 26)" />
            <ellipse cx="44" cy="27" rx="1.6" ry="2.6" transform="rotate(25 44 27)" />
          </g>
          <path {...ink} d="M8 35.5q4-4 8 0t8 0 8 0 8 0 8 0 8 0" />
          <rect {...solid} x="8" y="39" width="48" height="8" rx="4" />
          <path {...paper} d="M10 51h44c0 4-3 6.5-7 6.5H17c-4 0-7-2.5-7-6.5z" />
        </svg>
      )
  }
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 12" width="22" height="11" aria-hidden="true" {...common} strokeWidth={1.5}>
      <path d="M0 6h22M17 1l5 5-5 5" />
    </svg>
  )
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  )
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...common} strokeWidth={1.6}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  )
}

export function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
    </svg>
  )
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...common} strokeWidth={1.6}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}
