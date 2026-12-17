import { useEffect, useRef, useState } from 'react'
import '../styles/showcase.css'
import {
  Overview,
  LogoBurst,
  HeroScene,
  CategoryScene,
  FeaturedScene,
  LaptopScene,
  BetterScene,
  TestiScene,
  FooterScene,
} from './showcase/Scenes'

// Scenes play in this order, each for `ms` milliseconds, then loop.
// `enter` is the transition used when the scene comes in.
const SCENES = [
  { C: Overview, ms: 2600, enter: 'fade' },
  { C: LogoBurst, ms: 2600, enter: 'fade' },
  { C: HeroScene, ms: 3200, enter: 'zoom-out' },
  { C: CategoryScene, ms: 3000, enter: 'slide-up' },
  { C: FeaturedScene, ms: 4600, enter: 'slide-up' },
  { C: LaptopScene, ms: 4600, enter: 'fade' },
  { C: BetterScene, ms: 3400, enter: 'zoom-out' },
  { C: TestiScene, ms: 4200, enter: 'slide-up' },
  { C: FooterScene, ms: 3400, enter: 'slide-up' },
]

// Where each scene starts on the timeline, and the total length
const STARTS = SCENES.reduce((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + SCENES[i - 1].ms], [])
const TOTAL = STARTS[STARTS.length - 1] + SCENES[SCENES.length - 1].ms

const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Showcase() {
  const ref = useRef(null)
  const fillRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [run, setRun] = useState(0) // bumps to restart a scene after a seek
  const [prev, setPrev] = useState(null)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(reduceMotion)
  const playing = visible && !paused

  const startRef = useRef(0) // time the current scene (re)started
  const elapsedRef = useRef(0) // time already played in the current scene
  const resetRef = useRef(false) // next scene should start from 0

  // Only play while the film is on screen
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const goTo = (i) => {
    resetRef.current = true
    setPrev(index)
    setIndex(i)
    setRun((r) => r + 1)
  }

  // Scene timer: goes to the next scene when time is up, and remembers
  // how far it got when paused so it continues from the same point.
  useEffect(() => {
    if (resetRef.current) {
      elapsedRef.current = 0
      resetRef.current = false
    }
    if (!playing) return
    startRef.current = Date.now() - elapsedRef.current
    const t = setTimeout(() => goTo((index + 1) % SCENES.length), SCENES[index].ms - elapsedRef.current)
    return () => {
      clearTimeout(t)
      elapsedRef.current = Date.now() - startRef.current
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, run, playing])

  // Progress line: updated every frame without re-rendering the scenes
  useEffect(() => {
    let raf
    const draw = () => {
      const inScene = playing ? Date.now() - startRef.current : elapsedRef.current
      const p = (STARTS[index] + Math.min(inScene, SCENES[index].ms)) / TOTAL
      if (fillRef.current) fillRef.current.style.width = `${(p * 100).toFixed(2)}%`
      if (playing) raf = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [index, run, playing])

  // Remove the old scene once it has faded out
  useEffect(() => {
    if (prev === null) return
    const t = setTimeout(() => setPrev(null), 700)
    return () => clearTimeout(t)
  }, [prev])

  // Click on the line: jump to the scene at that point
  const seek = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const ms = ((e.clientX - r.left) / r.width) * TOTAL
    let i = STARTS.findLastIndex((s) => s <= ms)
    if (i < 0) i = 0
    goTo(i)
  }

  const Current = SCENES[index].C
  const Prev = prev !== null ? SCENES[prev].C : null

  return (
    <section className="container showcase-wrap">
      <div className={`film ${paused ? 'is-paused' : ''}`} ref={ref}>
        {Prev && (
          <div className="scene scene-out" key={`out-${prev}`}>
            <Prev />
          </div>
        )}
        {visible && (
          <div className={`scene in-${SCENES[index].enter}`} key={`in-${index}-${run}`}>
            <Current />
          </div>
        )}

        <div className="player">
          <button
            className="player-btn"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? 'Play' : 'Pause'}
          >
            {paused ? (
              <svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
            )}
          </button>
          <div className="player-track" onClick={seek} role="progressbar" aria-label="Film progress">
            <div className="player-fill" ref={fillRef} />
          </div>
        </div>
      </div>
    </section>
  )
}
