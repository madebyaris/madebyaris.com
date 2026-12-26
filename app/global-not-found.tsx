export { metadata } from './not-found-metadata'
import { SiteChrome, documentBodyClassName, documentFontClassName } from '@/components/document-shell'
import { NotFoundPage } from '@/components/not-found-page'
import './globals.css'

export default async function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning className={documentFontClassName()}>
      <body suppressHydrationWarning className={documentBodyClassName()}>
        <SiteChrome>
          <NotFoundPage />
        </SiteChrome>
      </body>
    </html>
  )
}
