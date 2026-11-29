'use client'

import { useSearchParams } from 'next/navigation'

import { PostListView } from '@/components/post/PostListView'
import type { PostSummary } from '@/lib/posts/types'

interface PostListFilteredProps {
  posts: PostSummary[]
  category: 'tech' | 'life'
}

// ?tag, ?sort를 클라이언트에서 읽어 페이지 자체는 정적으로 유지한다
export function PostListFiltered({ posts, category }: PostListFilteredProps) {
  const searchParams = useSearchParams()
  const activeTag = searchParams.get('tag')
  const activeSort =
    searchParams.get('sort') === 'popular' ? 'popular' : 'latest'

  return (
    <PostListView
      posts={posts}
      category={category}
      activeTag={activeTag}
      activeSort={activeSort}
    />
  )
}
