import PageHero from '@/components/PageHero'
import PageCTA from '@/components/PageCTA'
import IssueNav from '@/sections/issues/IssueNav'
import IssuesList from '@/sections/issues/IssuesList'

export const metadata = {
  title: 'Issues · Vox America',
  description:
    'Seven priorities. Practical, durable, local. The work guiding Vox America in 2026.',
}

export default function IssuesPage() {
  return (
    <>
      <PageHero
        eyebrow="The Platform"
        title="Seven priorities."
        titleAccent="One country."
        intro="Each issue below is paired with a real, county-level program — not just a position paper. We list what we do, where we do it, and how to join."
        meta={[
          { value: '7', label: 'Core priorities' },
          { value: '47', label: 'Bills tracked' },
          { value: '120+', label: 'Counties' },
        ]}
        image="https://images.unsplash.com/photo-1466721591366-2d5fba72006d?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Open road through a vast American landscape"
      />
      <IssueNav />
      <IssuesList />
      <PageCTA
        eyebrow="Take it further"
        title="Pick a priority. Pick a Saturday. Show up."
        body="Each priority above has volunteer roles, briefings, and field days near you. Start with the one that already matters most to your family."
        primaryLabel="Find your county"
        secondaryLabel="Read field reports"
        secondaryHref="/stories"
      />
    </>
  )
}
