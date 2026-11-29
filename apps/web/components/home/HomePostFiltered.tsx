'use client'

import { useSearchParams } from 'next/navigation'

import { HomePostView } from './HomePostView'
import type { HomeCategory, HomePostsByTab } from './HomePostView'

// ?category를 클라이언트에서 읽어 홈 페이지 자체는 정적으로 유지한다
export function HomePostFiltered({
  postsByTab,
}: {
  postsByTab: HomePostsByTab
}) {
  const raw = useSearchParams().get('category')
  const category: HomeCategory =
    raw === 'tech' || raw === 'life' ? raw : undefined

  return <HomePostView postsByTab={postsByTab} category={category} />
}
