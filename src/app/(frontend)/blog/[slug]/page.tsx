import Link from 'next/link'
import Image from 'next/image'
import AuthorCard from '../_components/author-card'

export default async function BlogPostPage() {
  return (
    <div>
      <div>
        <article>
          <header className="pb-8">
            <div className="inline-flex pb-4 items-center gap-2 text-md opacity-80">
              <Link title="Home Page" href={'/blog'}>
                See All Blogs
              </Link>
            </div>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              How to create a powerful scalable blog
            </h1>
            <div className="flex items-center justify-between">
              <AuthorCard author={'Amin Zare'} mode="page" role="Manager" />
              <div className="flex flex-col items-end">
                <time className="text-sm font-medium">21/2/2026, 18:30</time>
                <span className="text-sm opacity-90">5 min read</span>
              </div>
            </div>
          </header>
          <Image
            height={300}
            width={600}
            alt="Profile"
            loading="lazy"
            className="rounded-xl aspect-video w-full bg-zinc-700 mb-4"
            src={'/'}
          />
          <div className="flex flex-col gap-2 items-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur possimus ipsam,
            vero reprehenderit repellat corporis, a cupiditate aliquam mollitia, quibusdam odit sed
            id? Praesentium aperiam doloremque velit unde a, at laborum et itaque suscipit expedita
            sit dolorum sequi qui? Expedita, soluta, quod dignissimos totam odit dolore
            exercitationem tenetur fugiat ab sed sit quibusdam est tempora, modi et quo. Libero
            facilis neque voluptas facere eaque. Corrupti autem provident sint voluptatum mollitia
            aliquid iure culpa, corporis pariatur repudiandae, exercitationem in officia quis ipsa
            iusto aperiam aspernatur eos porro a quas maiores nemo reprehenderit. Earum voluptates
            quam molestias qui in quasi id architecto et, aliquam voluptatem exercitationem amet
            deserunt omnis, officiis possimus maiores perspiciatis quis quisquam, labore eos placeat
            modi. Eum dicta doloribus quod inventore culpa porro voluptas quasi fugiat. Tempore vel
            quis earum corrupti eum, voluptatibus enim sint veritatis animi quam nam ut placeat
            tempora similique voluptas a eos ipsam repellat. Impedit perspiciatis quaerat maxime
            illum numquam fugit soluta. Dolore adipisci officia cumque quidem nemo veniam illo quos
            laborum iste, aliquam accusantium dicta magni reiciendis vel ducimus, praesentium
            commodi sint molestias, id officiis! Possimus totam praesentium corporis eum voluptate
            animi quae inventore, fuga velit cumque, sit sequi aspernatur aperiam laboriosam ipsa
            sunt itaque voluptates. Rerum optio debitis, nisi, consequatur accusantium distinctio
            maxime ut possimus blanditiis officiis quam. Voluptates soluta ipsam sint minus in
            doloribus nihil voluptate! Porro perspiciatis itaque quo non, ducimus quae aliquid
            deserunt aspernatur rerum molestiae deleniti delectus esse necessitatibus nemo ipsum
            tempora officia vel commodi ullam amet? Soluta ipsum optio sunt debitis perferendis
            consequuntur velit aut enim porro explicabo mollitia quos iure magni cumque laborum sit,
            placeat deleniti nisi? Quas odit tempore ullam consequatur, reiciendis ipsa placeat modi
            nam eius recusandae veniam quaerat rerum voluptate perferendis doloribus possimus
            molestias perspiciatis laboriosam illo labore debitis deleniti ab totam? Quisquam labore
            quam earum corrupti, repellendus itaque dolorem excepturi aut sint quis exercitationem,
            consequuntur ea pariatur cupiditate, architecto quae deserunt eum laudantium officia
            mollitia quas quidem ut! Dolor quas molestias commodi temporibus. Perferendis corporis
            fugit ab ullam odio nam cupiditate voluptas voluptatem explicabo, esse cum iusto et
            voluptatum placeat? Labore praesentium at voluptas dignissimos laudantium illo laborum
            vitae cumque vero eligendi, quaerat libero eius fugit? A quidem odio optio illo
            architecto laboriosam quas non voluptate amet et dolorum culpa fuga iure inventore
            maxime cum accusamus iste nostrum debitis, adipisci facere accusantium? Inventore
            deleniti assumenda optio aperiam cumque! Veniam modi distinctio officiis vel blanditiis.
            Et, nemo odit autem quos magni vitae saepe aut! Eos et dolorem deserunt, facere
            necessitatibus expedita, quaerat adipisci atque eum earum rem sed quod obcaecati quo,
            quis amet officiis eligendi in excepturi nobis. Eos ratione provident ullam ut non
            libero quidem suscipit, nihil minus ipsum adipisci, soluta sint similique quisquam,
            dolorum hic aliquid enim illo aut totam! Amet quod voluptatum debitis facere tempora eos
            quasi officiis assumenda maxime est alias voluptate incidunt, et impedit numquam
            officia, labore nihil illo tenetur laudantium distinctio ipsa magni? Quo nesciunt vero
            dolorum sequi facilis excepturi eligendi veritatis provident repudiandae? Natus rerum
            asperiores enim?
          </div>
        </article>
      </div>
    </div>
  )
}

export const revalidate = 300
