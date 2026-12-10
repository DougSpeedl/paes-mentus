type Tone = 'claro' | 'vinho' | 'mostarda'

const file: Record<Tone, string> = {
  claro: '/marca/logo-mentus-claro.png',
  vinho: '/marca/logo-mentus.png',
  mostarda: '/marca/logo-mentus-mostarda.png',
}

/** Logo "Pães Mentu's" (recortado da arte da marca). */
export function Logo({ tone = 'claro', className }: { tone?: Tone; className?: string }) {
  return <img className={className} src={file[tone]} alt="Pães Mentu's" width={815} height={214} decoding="async" />
}

/** Logo sobre a mancha mostarda, com a mesma forma da arte da marca. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={`logo-mark ${className ?? ''}`}>
      <svg className="logo-mark__blob" viewBox="0 0 510 268" aria-hidden="true">
        <path d="M0 182C-0.5 172.8 2.5 160.3 4 152C5.5 143.7 6.8 138.7 9 132C11.2 125.3 13.8 118.7 17 112C20.2 105.3 24 98.7 28 92C32 85.3 35.7 78.7 41 72C46.3 65.3 52.5 58.7 60 52C67.5 45.3 74.7 38.7 86 32C97.3 25.3 114.2 16.5 128 12C141.8 7.5 157.2 6 169 5C180.8 4 189 4 199 6C209 8 219 12.7 229 17C239 21.3 249 26.5 259 32C269 37.5 279 45 289 50C299 55 307.3 59 319 62C330.7 65 345.7 65.8 359 68C372.3 70.2 386.5 72 399 75C411.5 78 423.2 81.3 434 86C444.8 90.7 454.8 96.7 464 103C473.2 109.3 482.2 116.5 489 124C495.8 131.5 501.7 140.8 505 148C508.3 155.2 509.3 160 509 167C508.7 174 506.3 182.5 503 190C499.7 197.5 495 203.7 489 212C483 220.3 474.5 232.3 467 240C459.5 247.7 452 253.7 444 258C436 262.3 426.5 264.5 419 266C411.5 267.5 407.3 267.5 399 267C390.7 266.5 382.3 265.7 369 263C355.7 260.3 335.7 255.3 319 251C302.3 246.7 285.7 240.7 269 237C252.3 233.3 235.7 230.3 219 229C202.3 227.7 185.7 228.2 169 229C152.3 229.8 135.7 232.8 119 234C102.3 235.2 82 236.3 69 236C56 235.7 49.2 234.3 41 232C32.8 229.7 25.7 226.2 20 222C14.3 217.8 10.3 213.7 7 207C3.7 200.3 0.5 191.2 0 182Z" fill="currentColor" />
      </svg>
      <img className="logo-mark__logo" src="/marca/logo-mentus.png" alt="Pães Mentu's" width={815} height={214} decoding="async" />
    </span>
  )
}

/** Slogan como na arte: letras estreitas, com O, E e A menores e sublinhados. */
const sloganLines = ['O', 'VERDADEIRO', 'PÃO']
const small = (line: string, i: number) => 'OEA'.includes(line[i]) && !(line === 'PÃO' && i === 1)

export function Slogan({ className }: { className?: string }) {
  return (
    <p className={`slogan ${className ?? ''}`} aria-label="O verdadeiro pão">
      {sloganLines.map((line) => (
        <span className="slogan__line" key={line} aria-hidden="true">
          {[...line].map((ch, i) =>
            small(line, i) ? (
              <span className="slogan__sm" key={i}>
                {ch}
              </span>
            ) : (
              ch
            ),
          )}
        </span>
      ))}
    </p>
  )
}

/** Mancha orgânica da marca (a forma mostarda atrás do logo). */
export function Blob({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 420" aria-hidden="true" preserveAspectRatio="none">
      <path
        d="M78 96C130 28 250 20 330 40c74 18 120-8 178 22 66 34 86 120 58 196-26 72-96 112-176 118-84 6-128-30-206-14C110 378 30 346 14 270 0 202 30 158 78 96Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Embalagem do produto (PNG recortado, sem fundo). */
export function Pack({
  id,
  alt,
  sizes = '(max-width: 760px) 60vw, 25vw',
  className,
  eager,
}: {
  id: string
  alt: string
  sizes?: string
  className?: string
  eager?: boolean
}) {
  return (
    <img
      className={className}
      src={`/produtos/${id}-480.webp`}
      srcSet={`/produtos/${id}-480.webp 480w, /produtos/${id}-960.webp 960w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

/** Foto da marca em /public/fotos (640 e 1280 px). */
export function BrandPhoto({ id, alt, sizes = '100vw', className }: { id: string; alt: string; sizes?: string; className?: string }) {
  return (
    <img
      className={className}
      src={`/fotos/${id}-1280.webp`}
      srcSet={`/fotos/${id}-640.webp 640w, /fotos/${id}-1280.webp 1280w`}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  )
}

/** Ramo de trigo no desenho da arte da marca: folhas em gota, alternadas, sobre um talo curvo. */
const leaf = (len: number, wid: number) =>
  `M0 0C${0.62 * wid} ${-0.3 * len} ${0.42 * wid} ${-0.8 * len} 0 ${-len}C${-0.4 * wid} ${-0.72 * len} ${-0.52 * wid} ${-0.26 * len} 0 0Z`
const leaves = [
  // [x, y, ângulo, comprimento, largura]
  [23, 112, 62, 40, 17],
  [22, 98, -24, 38, 16],
  [24, 90, 60, 38, 16],
  [23.5, 76, -20, 35, 15],
  [25, 68, 56, 35, 15],
  [24.5, 55, -14, 32, 14],
  [26, 48, 50, 32, 14],
  [26, 36, 8, 30, 13],
] as const

export function Wheat({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 64 132" aria-hidden="true" fill="currentColor">
      <path d="M9 131C15 126 19 120 22.5 110L25 44" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
      {leaves.map(([x, y, r, l, wd], i) => (
        <path key={i} d={leaf(l, wd)} transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
    </svg>
  )
}
