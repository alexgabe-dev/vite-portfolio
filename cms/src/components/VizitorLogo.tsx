import Image from 'next/image'
import vizitorLogo from './vizitor-logo.svg'

export default function VizitorLogo() {
  return (
    <span className="vizitor-cms-logo">
      <Image src={vizitorLogo} alt="Vizitor" width={164} height={52} unoptimized />
    </span>
  )
}
