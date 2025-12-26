"use client"

import { useEffect, useRef } from "react"
import * as d3 from "d3"
import * as topojson from "topojson-client"

interface RotatingEarthProps {
  width?: number
  height?: number
  className?: string
}

export default function RotatingEarth({ width = 900, height = 900, className }: RotatingEarthProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rotationRef = useRef<[number, number]>([0, 0])
  const isDragging = useRef(false)
  const lastMouseX = useRef(0)
  const lastMouseY = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = width
    canvas.height = height

    const init = async () => {
      const projection = d3.geoOrthographic()
        .scale(Math.min(width, height) / 2)
        .translate([width / 2, height / 2])
        .rotate(rotationRef.current as [number, number])

      const path = d3.geoPath(projection, ctx)

      // Load world data
      const world = await d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json') as any
      const countries = topojson.feature(world, world.objects.countries) as any
      const graticule = d3.geoGraticule()

      // Generate random points on land
      const points: [number, number][] = []
      for (let i = 0; i < 1000; i++) {
        let lambda: number, phi: number
        do {
          lambda = (Math.random() - 0.5) * 360
          phi = (Math.random() - 0.5) * 180
        } while (!countries.features.some((f: any) => d3.geoContains(f, [lambda, phi])))
        points.push([lambda, phi])
      }

      const animate = () => {
        if (!isDragging.current) {
          rotationRef.current[0] += 0.05
        }

        projection.rotate(rotationRef.current).scale(Math.min(width, height) / 2)

        ctx.fillStyle = 'black'
        ctx.fillRect(0, 0, width, height)

        // Draw graticule
        ctx.strokeStyle = 'rgba(255,255,255,0.3)'
        ctx.lineWidth = projection.scale() / 1000
        ctx.beginPath()
        path(graticule())
        ctx.stroke()

        // Draw continents
        ctx.strokeStyle = 'white'
        ctx.lineWidth = projection.scale() / 500
        ctx.beginPath()
        path(countries)
        ctx.stroke()

        // Draw dots
        points.forEach(([lambda, phi]) => {
          const distance = d3.geoDistance([rotationRef.current[0] * Math.PI / 180, rotationRef.current[1] * Math.PI / 180], [lambda * Math.PI / 180, phi * Math.PI / 180])
          if (distance < Math.PI / 2) {
            const projected = projection([lambda, phi])
            if (projected) {
              ctx.beginPath()
              ctx.arc(projected[0], projected[1], 2, 0, 2 * Math.PI)
              ctx.fillStyle = 'rgba(255,255,255,0.5)'
              ctx.fill()
            }
          }
        })

        requestAnimationFrame(animate)
      }
      animate()
    }
    init()
  }, [width, height])

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true
    lastMouseX.current = e.clientX
    lastMouseY.current = e.clientY
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) {
      const deltaX = e.clientX - lastMouseX.current
      const deltaY = e.clientY - lastMouseY.current
      rotationRef.current[0] += deltaX * 0.5
      rotationRef.current[1] -= deltaY * 0.5
      lastMouseX.current = e.clientX
      lastMouseY.current = e.clientY
    }
  }

  const handleMouseUp = () => {
    isDragging.current = false
  }


  return (
    <canvas
      ref={canvasRef}
      className={className}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ cursor: isDragging.current ? 'grabbing' : 'grab' }}
    />
  )
}