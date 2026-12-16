import React from 'react'

interface MediaFile {
  id?: number
  name?: string
  url?: string
  alt?: string
  alternativeText?: string
}

interface ContentSection {
  id?: number
  heading?: string
  text?: string
  image?: MediaFile
  cta_text?: string
  cta_link?: string
  layout?: string
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seo_description?: string
  html_head?: string
  hero_title?: string
  hero_subtitle?: string
  hero_badge?: string
  hero_image?: MediaFile
  cta_text?: string
  cta_link?: string
  sections?: ContentSection[]
  template?: string
  faq_title?: string
  FAQ?: { id?: number; question: string; answer: string }[]
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  accent_color?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: MediaFile
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: any[]
  footer_menu?: any[]
}

const getMediaAlt = (media?: MediaFile | null, fallback = '') => {
  if (!media) return fallback
  return media.alt || media.alternativeText || media.name || fallback
}

const styles = `
  .h2504pvcg6xy {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #1a1a2e;
    color: #f5f5f5;
    min-height: 100vh;
  }

  .clqzqab5vhsk {
    background: rgba(26, 26, 46, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #2a2a4a;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .hb9mid52qshx {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .d793w5m1uqru {
    font-size: 1.5rem;
    font-weight: 700;
    color: #ffd700;
    text-decoration: none;
  }

  .bpa3dj7o94w6 {
    display: flex;
    gap: 1.5rem;
  }

  .bpa3dj7o94w6 a {
    color: #a0a0a0;
    text-decoration: none;
    transition: color 0.3s;
  }

  .bpa3dj7o94w6 a:hover {
    color: #ffd700;
  }

  .nxssfikcmb8y {
    padding: 4rem 1rem;
    text-align: center;
    background: linear-gradient(180deg, #2a2a4a 0%, #1a1a2e 100%);
    position: relative;
  }

  .xsux750uh3e0 {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0.2;
  }

  .fuibrz0p3cvz {
    position: relative;
    max-width: 800px;
    margin: 0 auto;
  }

  .nxssfikcmb8y h1 {
    font-size: 3rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .nxssfikcmb8y p {
    font-size: 1.25rem;
    color: #a0a0a0;
    margin-bottom: 2rem;
  }

  .t5bmtye2cfyb {
    display: inline-block;
    background: #ffd700;
    color: #1a1a2e;
    padding: 0.75rem 2rem;
    border-radius: 8px;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, opacity 0.3s;
  }

  .t5bmtye2cfyb:hover {
    transform: translateY(-2px);
    opacity: 0.9;
  }

  .azvjjt9c23jc {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .azvjjt9c23jc h1, .azvjjt9c23jc h2, .azvjjt9c23jc h3 {
    color: #ffd700;
    margin: 2rem 0 1rem;
  }

  .azvjjt9c23jc p {
    color: #c0c0c0;
    line-height: 1.8;
    margin-bottom: 1.5rem;
  }

  .azvjjt9c23jc a {
    color: #ffd700;
  }

  .kbcmje7yrvoc {
    padding: 3rem 1rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .ginxmwxxsuv1 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
  }

  .ginxmwxxsuv1.v3o81gpwrfbz {
    direction: rtl;
  }

  .ginxmwxxsuv1.v3o81gpwrfbz > * {
    direction: ltr;
  }

  .kbcmje7yrvoc h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .kbcmje7yrvoc p {
    color: #a0a0a0;
    line-height: 1.8;
  }

  .kbcmje7yrvoc img {
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  }

  .fxusmz1mmw4t {
    background: #0f0f1a;
    border-top: 1px solid #2a2a4a;
    padding: 2rem 1rem;
    text-align: center;
    color: #606060;
  }

  .aocihpeys5cs {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .aocihpeys5cs h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 2rem;
    text-align: center;
  }

  .lnnkusye52xa {
    background: #1e1e3a;
    border: 1px solid #2a2a4a;
    border-radius: 8px;
    margin-bottom: 1rem;
    padding: 1.25rem 1.5rem;
  }

  .sso00c5xfsuw {
    font-size: 1.125rem;
    font-weight: 600;
    color: #ffd700;
    margin-bottom: 0.75rem;
  }

  .sf9tsqk4s9u4 {
    color: #a0a0a0;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .nxssfikcmb8y h1 { font-size: 2rem; }
    .ginxmwxxsuv1 { grid-template-columns: 1fr; }
    .bpa3dj7o94w6 { display: none; }
  }
`

export default function DefaultTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="h2504pvcg6xy">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="clqzqab5vhsk">
        <div className="hb9mid52qshx">
          <a href="/" className="d793w5m1uqru">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '40px'}} /> : siteName}
          </a>
          <nav className="bpa3dj7o94w6">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="nxssfikcmb8y">
        {page.hero_image?.url && (
          <div className="xsux750uh3e0" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="fuibrz0p3cvz">
          {page.hero_badge && <span style={{background: 'rgba(255,215,0,0.2)', color: '#ffd700', padding: '0.25rem 1rem', borderRadius: '20px', fontSize: '0.875rem'}}>{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          {page.cta_text && page.cta_link && (
            <a href={page.cta_link} className="t5bmtye2cfyb">{page.cta_text}</a>
          )}
        </div>
      </section>

      {page.content && (
        <div className="azvjjt9c23jc" dangerouslySetInnerHTML={{ __html: page.content }} />
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="kbcmje7yrvoc">
          <div className={`ginxmwxxsuv1 ${section.layout === 'text-right' ? 'v3o81gpwrfbz' : ''}`}>
            <div>
              {section.heading && <h2>{section.heading}</h2>}
              {section.text && <div dangerouslySetInnerHTML={{ __html: section.text }} />}
              {section.cta_text && section.cta_link && (
                <a href={section.cta_link} className="t5bmtye2cfyb" style={{marginTop: '1rem'}}>{section.cta_text}</a>
              )}
            </div>
            {section.image?.url && (
              <div>
                <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />
              </div>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <div className="aocihpeys5cs">
          {page.faq_title && <h2>{page.faq_title}</h2>}
          {page.FAQ.map((item, index) => (
            <div key={item.id || index} className="lnnkusye52xa">
              <div className="sso00c5xfsuw">{item.question}</div>
              <div className="sf9tsqk4s9u4">{item.answer}</div>
            </div>
          ))}
        </div>
      )}

      <footer className="fxusmz1mmw4t">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
      </footer>
    </div>
  )
}
