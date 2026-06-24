import PageHero from '@/components/PageHero'
import PageCTA from '@/components/PageCTA'
import Paths from '@/sections/get_involved/Paths'
import Volunteer from '@/sections/get_involved/Volunteer'
import Donate from '@/sections/get_involved/Donate'

export const metadata = {
  title: 'Get Involved · Vox America',
  description:
    'Four ways into the movement: volunteer, donate, run for office, or host an event.',
}

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Your week."
        titleAccent="Our country."
        intro="Real change is built one Saturday at a time. Pick one of four paths into the movement — and we'll match you with a captain near you within 48 hours."
        meta={[
          { value: '48h', label: 'Match time' },
          { value: '120+', label: 'Counties' },
          { value: '6', label: 'Volunteer roles' },
        ]}
        image="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Volunteers in conversation"
      />
      <Paths />
      <Volunteer />
      <Donate />
      <PageCTA
        eyebrow="Have a question first?"
        title="Talk to a real neighbor."
        body="Not sure where to start? Send a note. We'll connect you with the right captain — not a chatbot."
        primaryLabel="Contact us"
        primaryHref="/contact"
        secondaryLabel="Read our principles"
        secondaryHref="/about"
      />
    </>
  )
}
