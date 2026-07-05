import { useEffect, useRef } from 'react'

/**
 * Subtle Matrix-style falling green code rain, rendered on a fixed full-screen
 * canvas behind all page content. Tuned to stay faint so foreground text
 * remains readable, and disables itself when the user prefers reduced motion.
 */
export const MatrixRain: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const chars =
      'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFTAX$%¥#*+'.split('')
    const fontSize = 16
    let columns = 0
    let drops: number[] = []
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const setup = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      columns = Math.floor(window.innerWidth / fontSize)
      // Start each column at a random height so the rain isn't uniform.
      drops = Array.from({ length: columns }, () =>
        Math.floor((Math.random() * window.innerHeight) / fontSize)
      )
    }

    setup()

    let animationId = 0
    let last = 0
    const stepInterval = 55 // ms between frame advances — slower = calmer rain

    const draw = (time: number) => {
      animationId = requestAnimationFrame(draw)
      if (time - last < stepInterval) return
      last = time

      // Translucent black fade creates the trailing tail effect.
      ctx.fillStyle = 'rgba(0, 6, 4, 0.10)'
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight)

      ctx.font = `${fontSize}px monospace`

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize

        // Occasionally paint a bright "head" glyph, otherwise dim green.
        if (Math.random() > 0.975) {
          ctx.fillStyle = '#bbf7d0'
          ctx.shadowColor = '#4ade80'
          ctx.shadowBlur = 8
        } else {
          ctx.fillStyle = '#22c55e'
          ctx.shadowBlur = 0
        }
        ctx.fillText(char, x, y)
        ctx.shadowBlur = 0

        // Reset the column to the top at random once it falls off screen.
        if (y > window.innerHeight && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }

    animationId = requestAnimationFrame(draw)

    let resizeTimer: number
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(setup, 150)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', onResize)
      window.clearTimeout(resizeTimer)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-[0.22]"
      style={{
        maskImage:
          'radial-gradient(120% 100% at 50% 0%, #000 30%, rgba(0,0,0,0.35) 70%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(120% 100% at 50% 0%, #000 30%, rgba(0,0,0,0.35) 70%, transparent 100%)',
      }}
    />
  )
}
