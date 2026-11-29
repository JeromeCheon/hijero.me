import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'
import { PostListItem } from '@/components/post/PostListItem'
import type { PostSummary } from '@/lib/posts/types'
import { cn } from '@workspace/ui/lib/utils'

export type PostSort = 'latest' | 'popular'

interface PostListViewProps {
  posts: PostSummary[]
  category: 'tech' | 'life'
  activeTag: string | null
  activeSort: PostSort
}

// 순수 렌더링 컴포넌트 — 서버(Suspense fallback)와 클라이언트(쿼리 반영) 양쪽에서 쓴다
export function PostListView({
  posts,
  category,
  activeTag,
  activeSort,
}: PostListViewProps) {
  const t = useTranslations('PostList')

  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags))).sort()

  const filteredPosts = activeTag
    ? posts.filter((p) => p.tags.includes(activeTag))
    : posts

  // posts는 getAllPosts에서 이미 최신순 — popular는 조회수 정렬 도입 전까지 최신순 유지
  const sortedPosts =
    activeSort === 'popular'
      ? [...filteredPosts].sort(
          (a, b) =>
            new Date(b.publishedAt).getTime() -
            new Date(a.publishedAt).getTime()
        )
      : filteredPosts

  const titleKey = category === 'tech' ? 'techTitle' : 'lifeTitle'
  const pathname = `/${category}`
  const tagQuery = activeTag ? { tag: activeTag } : {}
  const sortQuery = activeSort === 'popular' ? { sort: activeSort } : {}

  return (
    <div className="mx-auto max-w-2xl py-8">
      <div className="flex flex-row justify-between gap-2">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="mb-1 text-3xl font-bold">{t(titleKey)}</h1>
          <p className="text-sm text-muted-foreground">
            {t('postCount', { count: filteredPosts.length })}
          </p>
        </div>
        {/* 정렬 버튼 */}
        <div>
          <div className="flex gap-1">
            {(['latest', 'popular'] as const).map((sortKey) => (
              <Link
                key={sortKey}
                href={{ pathname, query: { ...tagQuery, sort: sortKey } }}
                className={cn(
                  'rounded-md px-3 py-1 text-sm transition-colors',
                  activeSort === sortKey
                    ? 'bg-foreground font-medium text-background'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {sortKey === 'latest' ? t('sortLatest') : t('sortPopular')}
              </Link>
            ))}
          </div>
        </div>
      </div>
      {/* 태그 필터 */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Link
            href={{ pathname, query: sortQuery }}
            className={cn(
              'rounded-full px-3 py-1 text-sm font-medium transition-colors',
              activeTag === null
                ? 'bg-foreground text-background'
                : 'bg-muted text-muted-foreground hover:bg-muted/70'
            )}
          >
            #{t('allTag')}
          </Link>
          {allTags.map((tagItem) => (
            <Link
              key={tagItem}
              href={{ pathname, query: { tag: tagItem, ...sortQuery } }}
              className={cn(
                'rounded-full px-3 py-1 text-sm font-medium transition-colors',
                activeTag === tagItem
                  ? 'bg-foreground text-background'
                  : 'bg-muted text-muted-foreground hover:bg-muted/70'
              )}
            >
              #{tagItem}
            </Link>
          ))}
        </div>
      </div>

      {/* 포스트 목록 */}
      {sortedPosts.length > 0 ? (
        <div className="flex flex-col gap-4">
          {sortedPosts.map((post) => (
            <PostListItem key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-muted-foreground">
          {activeTag ? t('emptyTagged') : t('empty')}
        </p>
      )}
    </div>
  )
}
