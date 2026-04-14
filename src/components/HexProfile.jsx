import { motion } from 'framer-motion'

export default function HexProfile({ src, alt = 'Profile photo', className = '' }) {
  return (
    <div className={`relative mx-auto w-full max-w-[360px] ${className}`}>
      <div className="hex-container relative aspect-[1/1.08] w-full">
        {/* The glowing aura behind the hex */}
        <div className="hex-glow absolute inset-0" />

        {/* Supporting cyan background shape */}
        <div className="hex-shape hex-main absolute inset-0" />

        {/* The image with pop-out 3D effect */}
        <img
          src={src}
          alt={alt}
          className="hex-image-pixel"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
  )
}

