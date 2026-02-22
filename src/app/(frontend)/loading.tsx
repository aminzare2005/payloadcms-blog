import { ArticleCardSkeleton } from './blog/_components/article-card'

export default async function HomePage() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <ArticleCardSkeleton />
      <ArticleCardSkeleton />
      <ArticleCardSkeleton />
      <ArticleCardSkeleton />
    </div>
  )
}
