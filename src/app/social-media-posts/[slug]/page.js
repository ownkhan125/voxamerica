import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SOCIAL_POSTS, getPost, getAdjacent } from '@/lib/social-posts'
import Detail from '@/sections/social/Detail'

export function generateStaticParams() {
  return SOCIAL_POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return { title: 'Not found · Vox America' }
  return {
    title: `${post.title} · Vox America Social`,
    description: post.description,
  }
}

export default async function SocialPostDetailPage({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const { prev, next } = getAdjacent(slug)

  return (
    <Detail post={post} prev={prev} next={next} />
  )
}
