import Link from 'next/link'
import type { ReactNode } from 'react'
import Footer from '@/components/common/footer'
import Header from '@/components/common/header'
import { type SeoCard, cut } from '@/lib/seo/charbot'

export function SeoShell({ children, bottomSpace = false }: { children: ReactNode; bottomSpace?: boolean }) {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-background-light">
      <Header />
      <main className="mx-auto w-full max-w-3xl px-4 py-6 text-secondary-900 dark:text-dark-secondary-800">{children}</main>
      <Footer />
      {bottomSpace && <div className="h-24" aria-hidden />}
    </div>
  )
}

export function Breadcrumb({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="현재 위치" className="mb-4 text-xs text-secondary-500 dark:text-dark-secondary-500">
      {items.map((it, i) => (
        <span key={it.name}>
          {i > 0 && <span className="mx-1">›</span>}
          {it.href ? (
            <Link href={it.href} className="hover:underline">
              {it.name}
            </Link>
          ) : (
            it.name
          )}
        </span>
      ))}
    </nav>
  )
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 mt-10 text-lg font-bold md:text-xl">{children}</h2>
}

export function CardList({ cards }: { cards: SeoCard[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {cards.map((c) => (
        <li key={c.key}>
          <Link
            href={`/chat/${c.key}`}
            prefetch={false}
            className="block h-full overflow-hidden rounded-xl border border-secondary-200 dark:border-dark-secondary-200"
          >
            {c.img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.img} alt={`${c.title} 캐릭터`} loading="lazy" className="aspect-square w-full object-cover object-top" />
            )}
            <span className="block p-3">
              <strong className="block truncate text-sm">{c.title}</strong>
              <span className="mt-1 line-clamp-2 block text-xs text-secondary-600 dark:text-dark-secondary-600">
                {cut(c.intro, 70)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function JsonLd({ data }: { data: unknown }) {
  // '<' 를 바꿔 두지 않으면 캐릭터 글에 든 </script> 로 스크립트가 끊길 수 있음
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function breadcrumbLd(siteUrl: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${siteUrl}${it.path}` })),
  }
}
