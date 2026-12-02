"use client"

import { ReactNode, useRef, useState } from "react"

/**
 * DraggableCardStack (inspirado en React Bits Stack / CardSwap) — baraja 3D interactiva
 * que permite arrastrar la tarjeta frontal con el mouse o dedo para pasar a la siguiente,
 * o hacer clic en las cartas traseras / flechas.
 */
export function DraggableCardStack<T>({
  items,
  activeIndex,
  onChangeIndex,
  renderCard,
  minHeightClass = "min-h-[450px] sm:min-h-[420px]",
}: {
  items: readonly T[]
  activeIndex: number
  onChangeIndex: (nextIndex: number) => void
  renderCard: (item: T, idx: number, isFront: boolean) => ReactNode
  minHeightClass?: string
}) {
  const [dragX, setDragX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const startXRef = useRef<number | null>(null)
  const movedRef = useRef(false)

  const count = items.length
  const goNext = () => onChangeIndex((activeIndex + 1) % count)
  const goPrev = () => onChangeIndex((activeIndex - 1 + count) % count)

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startXRef.current = e.clientX
    movedRef.current = false
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return
    const dx = e.clientX - startXRef.current
    if (Math.abs(dx) > 6) movedRef.current = true
    setDragX(Math.max(-220, Math.min(220, dx)))
  }

  const handlePointerUp = () => {
    if (startXRef.current === null) return
    const dx = dragX
    startXRef.current = null
    setIsDragging(false)
    setDragX(0)
    if (dx <= -70) {
      goNext()
    } else if (dx >= 70) {
      goPrev()
    }
  }

  return (
    <div className={`relative select-none ${minHeightClass}`}>
      {items.map((item, idx) => {
        const offset = (idx - activeIndex + count) % count
        const isFront = offset === 0
        const baseY = offset * 14
        const baseRot = offset === 0 ? 0 : offset === 1 ? 2.2 : offset === 2 ? -2 : 0
        const baseScale = 1 - offset * 0.045
        const opacity = offset > 2 ? 0 : 1 - offset * 0.22
        const zIndex = count - offset

        const tx = isFront ? dragX : 0
        const rot = isFront ? dragX * 0.045 : baseRot

        return (
          <div
            key={idx}
            onPointerDown={isFront ? handlePointerDown : undefined}
            onPointerMove={isFront ? handlePointerMove : undefined}
            onPointerUp={isFront ? handlePointerUp : undefined}
            onPointerCancel={isFront ? handlePointerUp : undefined}
            onClick={() => {
              if (movedRef.current) return
              if (!isFront) onChangeIndex(idx)
              else goNext()
            }}
            style={{
              transform: `translate3d(${tx}px, ${baseY}px, 0) rotate(${rot}deg) scale(${baseScale})`,
              opacity,
              zIndex,
              touchAction: isFront ? "pan-y" : "auto",
            }}
            className={`absolute inset-x-0 top-0 ${
              isFront
                ? isDragging
                  ? "cursor-grabbing transition-none"
                  : "cursor-grab transition-all duration-500 ease-out"
                : "cursor-pointer transition-all duration-500 ease-out"
            }`}
          >
            {renderCard(item, idx, isFront)}
          </div>
        )
      })}
    </div>
  )
}
