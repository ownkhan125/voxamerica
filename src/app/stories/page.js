import PageHero from '@/components/PageHero'
import PageCTA from '@/components/PageCTA'
import StoryFeature from '@/sections/stories_page/StoryFeature'
import Archive from '@/sections/stories_page/Archive'

export const metadata = {
  title: 'Stories · Vox America',
  description:
    'Field reports, neighbor stories, and the briefings that come straight from our community organizers.',
}

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="From the field"
        title="The work, told plainly."
        titleAccent="By the people doing it."
        intro="No spin. No press release voice. Every story here was written by an organizer, a neighbor, or a family on the receiving end of the work."
        meta={[
          { value: '70+', label: 'Reports filed' },
          { value: 'Wkly', label: 'New stories' },
          { value: '6 min', label: 'Avg. read' },
        ]}
        image="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2000&auto=format&fit=crop"
        imageAlt="A town hall in session"
      />
      <StoryFeature />
      <Archive />
      <PageCTA
        eyebrow="Be a contributor"
        title="Have a story from your county?"
        body="If you organized it, lived it, or witnessed it — we want to publish it. Send us a note and a paragraph."
        primaryLabel="Submit a story"
        primaryHref="/contact"
        secondaryLabel="See our events"
        secondaryHref="/events"
      />
    </>
  )
}
