import Image from 'next/image'
import vizitorLogo from './vizitor-logo-orange.svg'

export default function VizitorLogo() {
  return (
    <Image
      src={vizitorLogo}
      alt="Vizitor"
      width={164}
      height={52}
      style={{ display: 'block', height: 'auto', maxWidth: '100%', marginInline: 'auto' }}
      unoptimized
    />
  )
}
