import { useEffect, useRef } from 'react'

export default function useReveal(delay = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('reveal-visible')
          obs.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    node.style.transitionDelay = `${delay}ms`
    node.classList.add('reveal')
    obs.observe(node)
    return () => obs.disconnect()
  }, [delay])
  return ref
}

