import Link from 'next/link'
import AuthorCard from './author-card'

type Props = {
  title: string
  slug: string
  summary: string
  author: string
  role: string
}

export default async function ArticleCard(props: Props) {
  return (
    <Link
      href={`/blog/${props.slug}`}
      className="bg-zinc-900 hover:brightness-105 min-h-44 duration-200 border border-zinc-800 rounded-md overflow-hidden shadow-xs"
    >
      <div className="gap-0 h-full flex flex-col justify-between">
        <div className="aspect-video w-full bg-zinc-700" />
        <div className="space-y-2 h-full p-4">
          <h1 className="text-2xl font-semibold tracking-tight">{props.title}</h1>
          <p>{props.summary}</p>
        </div>
        <AuthorCard author={props.author} role={props.role} mode="card" />
      </div>
    </Link>
  )
}

export async function ArticleCardSkeleton() {
  return (
    <div className="bg-zinc-900 hover:brightness-105 min-h-44 duration-200 border border-zinc-800 rounded-md overflow-hidden shadow-xs">
      <div className="gap-0 h-full flex flex-col justify-between">
        <div className="aspect-video w-full bg-zinc-800 animate-pulse" />
        <div className="space-y-2 h-full p-4">
          <h1 className="bg-zinc-800 text-transparent animate-pulse rounded-xl w-3/4 h-8"></h1>
          <div className="bg-zinc-800 text-transparent animate-pulse rounded-xl w-full h-5" />
          <div className="bg-zinc-800 text-transparent animate-pulse rounded-xl w-full h-5" />
          <div className="bg-zinc-800 text-transparent animate-pulse rounded-xl w-full h-5" />
        </div>
        <div className="px-4 py-3 border-t border-zinc-800">
          <div className="bg-zinc-800 text-transparent rounded-xl animate-pulse h-10 w-1/3"></div>
        </div>
      </div>
    </div>
  )
}
