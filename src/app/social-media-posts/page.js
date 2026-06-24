import PageHero from '@/components/PageHero'
import PageCTA from '@/components/PageCTA'
import { SOCIAL_POSTS, ALL_TAGS } from '@/lib/social-posts'
import Gallery from '@/sections/social/Gallery'

export const metadata = {
  title: 'Social Posts · Vox America',
  description:
    'Twenty cinematic social creatives — ten Instagram feed posts and ten stories — built on the Vox America design system.',
}

export default function SocialPostsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Campaign · 2026"
        title="The movement,"
        titleAccent="frame by frame."
        intro="A premium social campaign of twenty cinematic creatives — ten Instagram feed posts (1:1) and ten stories (9:16). Every layout is custom designed, every typeface is ours, and every pixel is on brand."
        meta={[
          { value: '20', label: 'Creatives' },
          { value: '10 / 10', label: 'Feed / Story' },
          { value: '1:1 · 9:16', label: 'Native ratios' },
        ]}
        image="https://images.unsplash.com/photo-1494172961521-33799ddd43a5?q=80&w=2000&auto=format&fit=crop"
        imageAlt="American flag in motion"
      />
      <Gallery posts={SOCIAL_POSTS} tags={ALL_TAGS} />
      <PageCTA
        eyebrow="Adapt the system"
        title="Need a version for your county chapter?"
        body="The whole social system — feed posts, stories, brand marks — can be tailored to your county and your candidates. Contact us to start the brief."
        primaryLabel="Contact the studio"
        primaryHref="/contact"
        secondaryLabel="See the platform"
        secondaryHref="/issues"
      />
    </>
  )
}
