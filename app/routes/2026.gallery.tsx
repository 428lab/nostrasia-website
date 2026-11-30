import { useTranslation } from 'react-i18next'

import { Layout } from '~/components/2026/Layout'
import { SectionHead } from '~/components/2026/SectionHead'
import { GALLERY_2026 } from '~/data/2026-gallery'
import { useLocalized } from '~/hooks/useLocalized'
import { useTo } from '~/hooks/useTo'

import type { LinksFunction, MetaFunction } from '@remix-run/node'

export const meta: MetaFunction = () => [
  { title: 'Gallery | Nostrasia 2026' },
  // 写真が入るまでは検索エンジンに載せない
  ...(GALLERY_2026.length === 0
    ? [{ name: 'robots', content: 'noindex' }]
    : []),
]

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  // functions/[[path]].ts はビルド後の JS（build/server）から型を推論するので、
  // そのままだと crossOrigin が string に広がって typecheck が通らない。
  // Object.freeze で包むとリテラル型（'anonymous'）のまま推論される。
  Object.freeze({
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  }),
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;700&family=Unbounded:wght@600;900&family=Zen+Kaku+Gothic+New:wght@400;700;900&display=swap',
  },
]

export default function Gallery() {
  const { t } = useTranslation()
  const localized = useLocalized()
  const to = useTo()

  return (
    <Layout>
      <section className="sec gallery" id="gallery">
        <div className="wrap">
          <SectionHead label={t('gallery.label')} title={t('gallery.title')} />
          {GALLERY_2026.length === 0 ? (
            <>
              <p className="gallery-empty">{t('gallery.empty')}</p>
              {/* トップは全ページ遷移で戻る */}
              <p className="faq-link">
                <a href={to('/2026')}>{t('gallery.back')}</a>
              </p>
            </>
          ) : (
            <ul className="gallery-grid">
              {GALLERY_2026.map(({ src, width, height, alt, credit }) => (
                <li key={src}>
                  <img
                    src={src}
                    width={width}
                    height={height}
                    alt={localized(alt)}
                    loading="lazy"
                  />
                  {credit && <small>{credit}</small>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </Layout>
  )
}
