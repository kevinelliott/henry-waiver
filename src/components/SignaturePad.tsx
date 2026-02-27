'use client'

import { useRef, useEffect, useCallback } from 'react'
import SignaturePadLib from 'signature_pad'

interface SignaturePadProps {
  onChange: (data: string | null) => void
}

export default function SignaturePad({ onChange }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const padRef = useRef<SignaturePadLib | null>(null)

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !padRef.current) return
    const ratio = Math.max(window.devicePixelRatio || 1, 1)
    const data = padRef.current.toData()
    canvas.width = canvas.offsetWidth * ratio
    canvas.height = canvas.offsetHeight * ratio
    const ctx = canvas.getContext('2d')
    if (ctx) ctx.scale(ratio, ratio)
    padRef.current.clear()
    padRef.current.fromData(data)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const pad = new SignaturePadLib(canvas, {
      backgroundColor: 'rgb(249, 250, 251)',
      penColor: 'rgb(17, 24, 39)',
    })
    padRef.current = pad

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    pad.addEventListener('endStroke', () => {
      if (pad.isEmpty()) {
        onChange(null)
      } else {
        onChange(pad.toDataURL())
      }
    })

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      pad.off()
    }
  }, [onChange, resizeCanvas])

  const clear = () => {
    padRef.current?.clear()
    onChange(null)
  }

  return (
    <div className="space-y-2">
      <div className="border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
        <canvas
          ref={canvasRef}
          className="w-full h-40 touch-none cursor-crosshair"
        />
      </div>
      <button
        type="button"
        onClick={clear}
        className="text-sm text-gray-500 hover:text-gray-700 underline"
      >
        Clear signature
      </button>
    </div>
  )
}
