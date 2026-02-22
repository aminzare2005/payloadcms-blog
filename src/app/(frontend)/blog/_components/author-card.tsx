import React from 'react'

type Props = {
  author: string
  role: string
  mode: 'card' | 'page'
}

function AuthorCard(props: Props) {
  if (props.mode === 'card') {
    return (
      <div className="flex items-center px-4 gap-1.5 border-t border-zinc-800 py-3">
        <div className="size-8 rounded-full bg-zinc-700" />
        <p className="text-sm text-zinc-300 flex flex-col">
          <span>{props.author}</span>
          <span className="opacity-60 text-xs">{props.role}</span>
        </p>
      </div>
    )
  } else if (props.mode === 'page') {
    return (
      <div className="flex items-center gap-2">
        <div className="size-10 rounded-full bg-zinc-700" />
        <p className="text-zinc-300 flex flex-col">
          <span>{props.author}</span>
          <span className="opacity-60 text-sm">{props.role}</span>
        </p>
      </div>
    )
  }
}

export default AuthorCard
