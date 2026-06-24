import About from '@/sections/about/About'
import Leadership from '@/sections/about/Leadership'
import Timeline from '@/sections/about/Timeline'
import Principles from '@/sections/about/Principles'
import PageHero from '@/components/PageHero'
import PageCTA from '@/components/PageCTA'

export const metadata = {
  title: 'About · Vox America',
  description:
    'Who we are, why we exist, and the principles that guide every door we knock.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Vox America"
        title="A movement built"
        titleAccent="by neighbors, for neighbors."
        intro="We are not a campaign or a consultant shop. We are a network of families, veterans, small business owners, and faith leaders organizing locally — because we believe the country is built one porch light at a time."
        meta={[
          { value: '2024', label: 'Founded' },
          { value: '120+', label: 'Counties' },
          { value: '42K+', label: 'Members' },
        ]}
        image="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Hands joined together in a circle"
      />
      <About />
      <Principles />
      <Timeline />
      <Leadership />
      <PageCTA
        title="Bring your conviction. We'll bring the work."
        body="If something here resonates, the next step is the easiest one — say hello. A real neighbor will respond within 48 hours."
        primaryLabel="Join the movement"
        secondaryLabel="Read our priorities"
        secondaryHref="/issues"
      />
    </>
  )
}
