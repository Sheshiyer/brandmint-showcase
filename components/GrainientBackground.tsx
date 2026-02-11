'use client'

import dynamic from 'next/dynamic'

const Grainient = dynamic(() => import('./reactbits/Grainient'), {
  ssr: false,
})

export function GrainientBackground() {
  return (
    <Grainient
      timeSpeed={0.15}
      colorBalance={0.0}
      warpStrength={0.5}
      warpFrequency={3.0}
      warpSpeed={1.0}
      warpAmplitude={80.0}
      blendAngle={0.0}
      blendSoftness={0.1}
      rotationAmount={200.0}
      noiseScale={1.5}
      grainAmount={0.06}
      grainScale={2.5}
      grainAnimated={true}
      contrast={1.6}
      gamma={0.8}
      saturation={0.3}
      zoom={0.8}
      color1="#0a1a0a"
      color2="#050505"
      color3="#001a00"
      className="!fixed inset-0 -z-10"
    />
  )
}
