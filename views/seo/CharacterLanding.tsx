import Link from 'next/link'
import { type SeoCard, type SeoCharbot, SITE_URL, cut, isIndexable } from '@/lib/seo/charbot'
import { themesOfTags } from '@/lib/seo/themes'
import { Breadcrumb, CardList, H2, JsonLd, SeoShell, breadcrumbLd } from './parts'
import StartChatButton from './StartChatButton'

export default function CharacterLanding({ c, related }: { c: SeoCharbot; related: SeoCard[] }) {
  const open = isIndexable(c)
  const adult = c.nsfw === 1
  const themes = themesOfTags(c.tags)
  const theme = themes[0]
  return (
    <SeoShell bottomSpace>
      {open && (
        <JsonLd
          data={breadcrumbLd(SITE_URL, [
            { name: '홈', path: '/' },
            { name: '캐릭터', path: '/characters' },
            ...(theme ? [{ name: theme.name, path: `/characters/${theme.slug}` }] : []),
            { name: c.title, path: `/chat/${c.key}` },
          ])}
        />
      )}
      <Breadcrumb
        items={[
          { name: '홈', href: '/' },
          { name: '캐릭터', href: '/characters' },
          ...(theme ? [{ name: theme.name, href: `/characters/${theme.slug}` }] : []),
          { name: c.title },
        ]}
      />
      <article>
        <div className="flex flex-col gap-5 sm:flex-row">
          {!adult && c.img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={c.img}
              alt={`${c.title} 캐릭터 이미지`}
              className="aspect-square w-full rounded-2xl object-cover object-top sm:w-64"
            />
          )}
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold">{c.title}</h1>
            {c.author && (
              <p className="mt-1 text-sm text-secondary-500">
                만든 사람{' '}
                <Link href={`/author/${encodeURIComponent(c.author)}`} prefetch={false} className="underline">
                  {c.author}
                </Link>
              </p>
            )}
            {c.intro && <p className="mt-4 whitespace-pre-line leading-relaxed">{cut(c.intro, 400)}</p>}
            {c.tags.length > 0 && (
              <p className="mt-4 flex flex-wrap gap-2 text-xs">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-full bg-secondary-100 px-3 py-1 text-secondary-700 dark:bg-dark-secondary-100 dark:text-dark-secondary-700">
                    #{t}
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>

        {!adult && c.firstScene && (
          <>
            <H2>첫 장면</H2>
            <p className="whitespace-pre-line rounded-2xl bg-secondary-50 p-4 text-sm leading-relaxed dark:bg-dark-secondary-50">
              {cut(c.firstScene, 900)}
            </p>
            <p className="mt-2 text-sm text-secondary-500">이 장면 다음을 직접 이어 쓰면 {c.title} 캐릭터가 답해요.</p>
          </>
        )}

        {!adult && c.detail && (
          <>
            <H2>캐릭터 소개</H2>
            <p className="whitespace-pre-line text-sm leading-relaxed">{cut(c.detail, 1800)}</p>
          </>
        )}
      </article>

      {related.length > 0 && (
        <>
          <H2>비슷한 캐릭터</H2>
          <CardList cards={related} />
        </>
      )}
      {themes.length > 0 && (
        <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {themes.map((t) => (
            <Link key={t.slug} href={`/characters/${t.slug}`} prefetch={false} className="underline">
              {t.name} 캐릭터 더 보기
            </Link>
          ))}
        </p>
      )}

      <div className="fixed inset-x-0 bottom-0 z-[90] border-t border-secondary-100 bg-white/95 p-3 dark:border-dark-secondary-100 dark:bg-dark-background-light/95">
        <div className="mx-auto max-w-3xl">
          <StartChatButton id={c.key} title={c.title} />
        </div>
      </div>
    </SeoShell>
  )
}
