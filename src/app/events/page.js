import PageHero from '@/components/PageHero'
import PageCTA from '@/components/PageCTA'
import Featured from '@/sections/events_page/Featured'
import Calendar from '@/sections/events_page/Calendar'

export const metadata = {
  title: 'Events · Vox America',
  description:
    'Find the next rally, town hall, training, and field day near you. The cycle runs on showing up.',
}

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Where we'll be."
        titleAccent="Come stand with us."
        intro="Every week we are gathering — for rallies, briefings, dinners, training, and the unglamorous Saturday work that wins elections."
        meta={[
          { value: '24', label: 'Upcoming events' },
          { value: '12', label: 'Counties' },
          { value: 'Wkly', label: 'Field days' },
        ]}
        image="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Audience at a town hall"
      />
      <Featured />
      <Calendar />
      <PageCTA
        eyebrow="Host an event"
        title="Host one in your county. We'll bring the volunteers."
        body="From kitchen-table conversations to courthouse rallies, we'll provide planning, materials, and people. You bring the porch."
        primaryLabel="Host an event"
        primaryHref="/get-involved"
        secondaryLabel="Contact a field organizer"
        secondaryHref="/contact"
      />
    </>
  )
}
