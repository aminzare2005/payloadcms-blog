import ArticleCard from './blog/_components/article-card'

export default async function HomePage() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <ArticleCard
        slug="aiaiaia"
        title="How does ai works"
        summary="sldaj kdsakldj lakjd lkaj kldjsakljd kajd lkajd lkjsalk djaksljd klasjd lksajdlkasjd klajslkdjls d"
        author="Amin Zare"
        role="Creator"
      />
      <ArticleCard
        slug="AAAA"
        title="Going crazy on responsive websites"
        summary="sldaj kdsakldj lakjd lkaj kldjsakljd kajd lkajd lkjsalk djaksljd klasjd lksajdlkasjd klajslkdjls d"
        author="Amin Zare"
        role="Creator"
      />
      <ArticleCard
        slug="ddjfsflk"
        title="What is blurDataUrl?"
        summary="sldaj kdsakldj lakjd lkaj kldjsakljd kajd lkajd lkjsalk djaksljd klasjd lksajdlkasjd klajslkdjls d"
        author="Amin Zare"
        role="Creator"
      />
    </div>
  )
}
