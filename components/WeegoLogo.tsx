export function WeegoLogoWhite({ height = 32 }: { height?: number }) {
  const width = Math.round(height * (1991.29 / 851.26))
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo-weego.svg" alt="WEEGO" width={width} height={height}
      style={{ filter: 'brightness(0) invert(1)', display: 'block' }} />
  )
}

export function WeegoLogoDark({ height = 32 }: { height?: number }) {
  const width = Math.round(height * (1991.29 / 851.26))
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo-weego.svg" alt="WEEGO" width={width} height={height}
      style={{ display: 'block' }} />
  )
}

export function WeegoFavicon({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="14" fill="#0D3320"/>
      <line x1="20" y1="54" x2="58" y2="54" stroke="#3A7A4A" strokeWidth="11" strokeLinecap="square"/>
      <polyline points="50,37 68,54 50,71" stroke="#3A7A4A" strokeWidth="11" strokeLinecap="square" strokeLinejoin="miter" fill="none"/>
    </svg>
  )
}
