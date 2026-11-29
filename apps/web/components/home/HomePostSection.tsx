import { Suspense } from 'react'

import { getAllPosts } from '@/lib/posts/getAllPosts'
import { toPostSummary } from '@/lib/posts/types'
import { HomePostFiltered } from './HomePostFiltered'
import { HomePostView } from './HomePostView'
import type { HomePostsByTab } from './HomePostView'

const HOME_POST_LIMIT = 3

export function HomePostSection({ locale }: { locale: string }) {
  const top = (category?: 'tech' | 'life') =>
    getAllPosts(locale, category).slice(0, HOME_POST_LIMIT).map(toPostSummary)

  // 탭 3개분(최대 9개)을 빌드 시 미리 계산해 탭 전환에 서버 렌더링이 필요 없게 한다
  const postsByTab: HomePostsByTab = {
    all: top(),
    tech: top('tech'),
    life: top('life'),
  }

  return (
    <Suspense
      fallback={<HomePostView postsByTab={postsByTab} category={undefined} />}
    >
      <HomePostFiltered postsByTab={postsByTab} />
    </Suspense>
  )
}
