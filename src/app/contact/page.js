import PageHero from '@/components/PageHero'
import PageCTA from '@/components/PageCTA'
import ContactForm from '@/sections/contact/ContactForm'
import Offices from '@/sections/contact/Offices'

export const metadata = {
  title: 'Contact · Vox America',
  description:
    'Say hello. A real neighbor will reply. Press, donor relations, and county field offices.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="A real person"
        titleAccent="on the other end."
        intro="No call centers. No autoresponders. Every message is read and answered by a member of our team or a county captain."
        meta={[
          { value: '48h', label: 'Reply time' },
          { value: '4', label: 'Offices' },
          { value: '120+', label: 'Counties' },
        ]}
        image="https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Architectural columns at sunset"
      />
      <ContactForm />
      <Offices />
      <PageCTA
        eyebrow="Prefer to start in person?"
        title="Find a Saturday event near you."
        body="Most of our best conversations begin at a rally, a town hall, or a Saturday field day. The calendar is updated weekly."
        primaryLabel="See the calendar"
        primaryHref="/events"
        secondaryLabel="Read field reports"
        secondaryHref="/stories"
      />
    </>
  )
}
