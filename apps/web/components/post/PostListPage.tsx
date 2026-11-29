import { Suspense } from 'react'

import { getAllPosts } from '@/lib/posts/getAllPosts'
import { toPostSummary } from '@/lib/posts/types'
import { PostListFiltered } from '@/components/post/PostListFiltered'
import { PostListView } from '@/components/post/PostListView'

interface PostListPageProps {
  locale: string
  category: 'tech' | 'life'
}

export default function PostListPage({ locale, category }: PostListPageProps) {
  const posts = getAllPosts(locale, category).map(toPostSummary)

  // fallback = 필터 없는 전체 목록 → 정적 HTML에 포스트 링크가 그대로 포함된다(SEO)
  return (
    <Suspense
      fallback={
        <PostListView
          posts={posts}
          category={category}
          activeTag={null}
          activeSort="latest"
        />
      }
    >
      <PostListFiltered posts={posts} category={category} />
    </Suspense>
  )
}
