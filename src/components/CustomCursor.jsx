import React, { useEffect, useRef } from 'react'

const CustomCursor = () => {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const mouse = useRef({ x: pos.current.x, y: pos.current.y })
  const requestRef = useRef(null)

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouch) return

    const onMouseMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate3d(-50%, -50%, 0)`
      }
    }

    document.addEventListener('mousemove', onMouseMove)

    // initialize positions so dot and ring are centered before any mousemove
    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate3d(-50%, -50%, 0)`
      dotRef.current.style.transition = 'transform 60ms linear, background 180ms ease'
    }
    if (ringRef.current) {
      ringRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate3d(-50%, -50%, 0)`
      ringRef.current.style.transition = 'transform 120ms ease, border-color 180ms ease, opacity 180ms ease'
    }

    const render = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.12
      pos.current.y += (mouse.current.y - pos.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate3d(-50%, -50%, 0)`
      }
      requestRef.current = requestAnimationFrame(render)
    }

    requestRef.current = requestAnimationFrame(render)

    const addHover = () => {
      if (dotRef.current) dotRef.current.classList.add('cursor-hover')
      if (ringRef.current) ringRef.current.classList.add('cursor-hover-ring')
    }
    const removeHover = () => {
      if (dotRef.current) dotRef.current.classList.remove('cursor-hover')
      if (ringRef.current) ringRef.current.classList.remove('cursor-hover-ring')
    }

    const mouseOverHandler = (e) => {
      const target = e.target
      if (target.closest && target.closest('a, button, input, textarea, select, label, [role="button"]')) addHover()
    }
    const mouseOutHandler = () => removeHover()

    document.addEventListener('mouseover', mouseOverHandler)
    document.addEventListener('mouseout', mouseOutHandler)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(requestRef.current)
      document.removeEventListener('mouseover', mouseOverHandler)
      document.removeEventListener('mouseout', mouseOutHandler)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </>
  )
}

export default CustomCursor
