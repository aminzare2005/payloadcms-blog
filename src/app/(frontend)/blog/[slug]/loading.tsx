import Link from 'next/link'
import Image from 'next/image'

export default function BlogPostPage() {
  return (
    <div>
      <div>
        <article>
          <header className="pb-8">
            <div className="h-10 mb-4 bg-zinc-800 text-transparent animate-pulse rounded-xl" />
            <div className="rounded-xl h-20 animate-pulse bg-zinc-800 mb-6" />
            <div className="flex items-center justify-between">
              <div className="bg-zinc-800 text-transparent rounded-xl animate-pulse h-18 w-1/3"></div>
              <div className="bg-zinc-800 text-transparent rounded-xl animate-pulse h-18 w-1/3"></div>
            </div>
          </header>
          <div className="space-y-3">
            <div className="h-8 w-full rounded-xl bg-zinc-800 animate-pulse" />
            <div className="h-8 w-full rounded-xl bg-zinc-800 animate-pulse" />
            <div className="h-8 w-full rounded-xl bg-zinc-800 animate-pulse" />
            <div className="h-8 w-full rounded-xl bg-zinc-800 animate-pulse" />
            <div className="h-8 w-full rounded-xl bg-zinc-800 animate-pulse" />
          </div>
        </article>
      </div>
    </div>
  )
}

export const revalidate = 300
