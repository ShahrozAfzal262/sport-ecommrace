import { useEffect, useRef, useState } from 'react'

// One shared observer for the whole page: each element is animated once,
// the first time it scrolls into view.
let observer
const callbacks = new Map()

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            callbacks.get(e.target)?.()
            observer.unobserve(e.target)
            callbacks.delete(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
  }
  return observer
}

export function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = getObserver()
    callbacks.set(el, () => setInView(true))
    obs.observe(el)
    return () => {
      obs.unobserve(el)
      callbacks.delete(el)
    }
  }, [])
  return [ref, inView]
}

/*
  Wrap anything to animate it in on scroll.
  type: up | right | left | zoom | blur | rise
  delay: seconds, for one-after-another effects
*/
export default function Reveal({ as: Tag = 'div', type = 'up', delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal r-${type} ${inView ? 'in' : ''} ${className}`}
      style={{ ...style, '--d': `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Number that counts up from 0 when it scrolls into view
export function CountUp({ to, suffix = '', duration = 1600 }) {
  const [ref, inView] = useInView()
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    const start = Date.now()
    const timer = setInterval(() => {
      const k = Math.min(1, (Date.now() - start) / duration)
      setValue(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k === 1) clearInterval(timer)
    }, 30)
    return () => clearInterval(timer)
  }, [inView, to, duration])
  return (
    <strong ref={ref}>
      {value}
      {suffix}
    </strong>
  )
}
