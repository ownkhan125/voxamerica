export const SOCIAL_POSTS = [
  // === Feed (1:1 · 1080×1080) ===
  {
    slug: 'feed-01',
    type: 'feed',
    title: 'We Are The Voice.',
    description: 'A typographic manifesto card on cream — three lines of conviction, one stamped seal.',
    tags: ['Typography', 'Manifesto'],
    width: 1080,
    height: 1080,
  },
  {
    slug: 'feed-02',
    type: 'feed',
    title: '42,150+ Members.',
    description: 'The movement in numbers — wine ground, starred grid, an oversized member count.',
    tags: ['Stats', 'Impact'],
    width: 1080,
    height: 1080,
  },
  {
    slug: 'feed-03',
    type: 'feed',
    title: 'Field Report · Coquille.',
    description: 'A community photo crowned by a chip, a cream caption strip running across the bottom.',
    tags: ['Field', 'Photo'],
    width: 1080,
    height: 1080,
  },
  {
    slug: 'feed-04',
    type: 'feed',
    title: 'Liberty, First.',
    description: 'Issue 01 of the platform — a wine canvas with a vertical photo strip and "01" lockup.',
    tags: ['Issues', 'Platform'],
    width: 1080,
    height: 1080,
  },
  {
    slug: 'feed-05',
    type: 'feed',
    title: 'A Voice Heard.',
    description: 'Editorial quote card with an oversize quote mark, attribution, and avatar.',
    tags: ['Voices', 'Quote'],
    width: 1080,
    height: 1080,
  },
  {
    slug: 'feed-06',
    type: 'feed',
    title: 'Independence Day Rally.',
    description: 'A two-color split: date on the wine left, event details on the cream right.',
    tags: ['Event', 'Date'],
    width: 1080,
    height: 1080,
  },
  {
    slug: 'feed-07',
    type: 'feed',
    title: 'The Three Rules.',
    description: 'Three rules in oversize Bowlby — listen, decide, show up — anchored by stars.',
    tags: ['Manifesto', 'Typography'],
    width: 1080,
    height: 1080,
  },
  {
    slug: 'feed-08',
    type: 'feed',
    title: 'The Voice That Built America.',
    description: 'A cinematic full-bleed hero with layered dark gradient and stacked title.',
    tags: ['Hero', 'Photo'],
    width: 1080,
    height: 1080,
  },
  {
    slug: 'feed-09',
    type: 'feed',
    title: 'Real Numbers, Real Neighbors.',
    description: 'A triple stat lockup on wine — three rounded panels with the platform totals.',
    tags: ['Stats', 'Impact'],
    width: 1080,
    height: 1080,
  },
  {
    slug: 'feed-10',
    type: 'feed',
    title: 'Brand Mark · VOX·AMERICA.',
    description: 'A radial noir frame featuring the wordmark and Est. 1776 dateline.',
    tags: ['Brand', 'Wordmark'],
    width: 1080,
    height: 1080,
  },

  // === Story (9:16 · 1080×1920) ===
  {
    slug: 'story-01',
    type: 'story',
    title: 'We Listen First.',
    description: 'A tall typography poem — five lines of mission, anchored with a star row.',
    tags: ['Manifesto', 'Typography'],
    width: 1080,
    height: 1920,
  },
  {
    slug: 'story-02',
    type: 'story',
    title: '42,150+ Neighbors.',
    description: 'A centered hero number on wine with a star bar and "neighbors, organized."',
    tags: ['Stats', 'Impact'],
    width: 1080,
    height: 1920,
  },
  {
    slug: 'story-03',
    type: 'story',
    title: 'July 4 Rally.',
    description: 'Photo top, cream lower half with a giant date and an event detail list.',
    tags: ['Event', 'Photo'],
    width: 1080,
    height: 1920,
  },
  {
    slug: 'story-04',
    type: 'story',
    title: 'A Veteran\'s Voice.',
    description: 'A long wine quote card with avatar, role, and the Voices series watermark.',
    tags: ['Voices', 'Quote'],
    width: 1080,
    height: 1920,
  },
  {
    slug: 'story-05',
    type: 'story',
    title: 'Liberty Vertical.',
    description: 'A vertical issue page — "01 Liberty, first." beside a tall right-edge photo.',
    tags: ['Issues', 'Platform'],
    width: 1080,
    height: 1920,
  },
  {
    slug: 'story-06',
    type: 'story',
    title: 'A Community Leader.',
    description: 'Editorial portrait at top, dark voice block below with a glowing quote mark.',
    tags: ['Voices', 'Photo'],
    width: 1080,
    height: 1920,
  },
  {
    slug: 'story-07',
    type: 'story',
    title: 'A Week in the Movement.',
    description: 'A three-photo grid with caption tiles — the rhythm of a week on the ground.',
    tags: ['Field', 'Photo'],
    width: 1080,
    height: 1920,
  },
  {
    slug: 'story-08',
    type: 'story',
    title: 'Lincoln · Reagan Dinner.',
    description: 'A calendar card with a centered "AUG 14" and structured event details.',
    tags: ['Event', 'Date'],
    width: 1080,
    height: 1920,
  },
  {
    slug: 'story-09',
    type: 'story',
    title: 'I\'m In.',
    description: 'A bold crimson pledge — two words, all conviction, with supporting copy.',
    tags: ['Pledge', 'Manifesto'],
    width: 1080,
    height: 1920,
  },
  {
    slug: 'story-10',
    type: 'story',
    title: 'One Country. One Voice.',
    description: 'A noir wordmark closer — framed by corner brackets and a closing line.',
    tags: ['Brand', 'Wordmark'],
    width: 1080,
    height: 1920,
  },
]

export const ALL_TAGS = Array.from(new Set(SOCIAL_POSTS.flatMap((p) => p.tags))).sort()

export function getPost(slug) {
  return SOCIAL_POSTS.find((p) => p.slug === slug) ?? null
}

export function getAdjacent(slug) {
  const i = SOCIAL_POSTS.findIndex((p) => p.slug === slug)
  if (i === -1) return { prev: null, next: null }
  const prev = i > 0 ? SOCIAL_POSTS[i - 1] : SOCIAL_POSTS[SOCIAL_POSTS.length - 1]
  const next = i < SOCIAL_POSTS.length - 1 ? SOCIAL_POSTS[i + 1] : SOCIAL_POSTS[0]
  return { prev, next }
}
