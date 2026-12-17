import Reveal from './Reveal'

export default function Intro() {
  return (
    <section className="intro container">
      <Reveal as="p" type="blur">
        PlayZone is a modern <strong>sports e-commerce website</strong> designed to make
        discovering and shopping for sports gear feel energetic, visual, and effortless. The
        experience brings{' '}
        <strong>
          sports equipment, product categories, featured gear, promotions, and performance-focused
          content
        </strong>{' '}
        together in one streamlined shopping journey.
      </Reveal>
      <Reveal as="p" type="blur" delay={0.15}>
        The homepage uses a high-impact hero section to create an immediate connection with sports
        and performance, followed by product discovery sections for{' '}
        <strong>Football, Cricket, Tennis, and Footwear</strong>. Product cards highlight pricing,
        categories, wishlist actions, and essential shopping information, while promotional banners
        and collection CTAs help users move naturally from browsing to purchase.
      </Reveal>
    </section>
  )
}
