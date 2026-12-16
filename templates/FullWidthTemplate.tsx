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
  .blbue7caqhql {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #0a0a0a;
    color: #fff;
    min-height: 100vh;
  }

  .p6sbz4gs5u7s {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    padding: 1.5rem 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 100;
    background: rgba(10, 10, 10, 0.9);
    backdrop-filter: blur(20px);
  }

  .t4l3kez1t6f0 {
    font-size: 1.25rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
  }

  .nhr1fnftzzhn {
    display: flex;
    gap: 2.5rem;
    align-items: center;
  }

  .nhr1fnftzzhn a {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s;
  }

  .nhr1fnftzzhn a:hover {
    color: #fff;
  }

  .oduoo1ckcrtp {
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .ijd84lcww9l1 {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }

  .ej9xft62l3k4 {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.3) 100%);
  }

  .wuoxgihooqnh {
    position: relative;
    padding: 0 3rem;
    max-width: 50%;
  }

  .pacnghggiwdu {
    display: inline-block;
    background: linear-gradient(135deg, #ff6b6b, #ff8e53);
    color: #fff;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 1.5rem;
  }

  .oduoo1ckcrtp h1 {
    font-size: 4.5rem;
    font-weight: 700;
    line-height: 1.05;
    margin-bottom: 1.5rem;
    letter-spacing: -0.03em;
  }

  .oduoo1ckcrtp p {
    font-size: 1.25rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.7;
    margin-bottom: 2.5rem;
    max-width: 500px;
  }

  .dpg089icem7m {
    display: inline-block;
    background: #fff;
    color: #0a0a0a;
    padding: 1rem 2.5rem;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .dpg089icem7m:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(255,255,255,0.2);
  }

  .q7yazzppv3mu {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.3);
    color: #fff;
    margin-left: 1rem;
  }

  .q7yazzppv3mu:hover {
    background: rgba(255,255,255,0.1);
    box-shadow: none;
  }

  .d1yz8dqz1ovl {
    min-height: 100vh;
    display: flex;
    position: relative;
  }

  .d1yz8dqz1ovl:nth-child(even) {
    flex-direction: row-reverse;
  }

  .luajenna5dki {
    width: 50%;
    background-size: cover;
    background-position: center;
  }

  .u0g5g6yhx29x {
    width: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4rem 5rem;
    background: #0a0a0a;
  }

  .d1yz8dqz1ovl:nth-child(even) .u0g5g6yhx29x {
    background: #111;
  }

  .d1yz8dqz1ovl h2 {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    letter-spacing: -0.02em;
  }

  .vvaomx92iylk {
    font-size: 1.125rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.8;
  }

  .d1yz8dqz1ovl .dpg089icem7m {
    margin-top: 2.5rem;
    align-self: flex-start;
  }

  .tipj6uc3b2oy {
    padding: 6rem 3rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .tipj6uc3b2oy h2 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }

  .vcyzaxstlib0 {
    font-size: 1.125rem;
    line-height: 1.9;
    color: rgba(255,255,255,0.8);
  }

  .vcyzaxstlib0 h2, .vcyzaxstlib0 h3 {
    color: #fff;
    margin: 2.5rem 0 1rem;
  }

  .vcyzaxstlib0 p {
    margin-bottom: 1.5rem;
  }

  .vcyzaxstlib0 a {
    color: #ff8e53;
  }

  .ncnvylohqejc {
    background: #050505;
    padding: 4rem 3rem;
    text-align: center;
  }

  .edny321uiphn {
    color: rgba(255,255,255,0.4);
    font-size: 0.875rem;
  }

  .twy4dtxzm5nz {
    padding: 6rem 3rem;
    background: #111;
  }

  .kt7qxr9y5lkc {
    max-width: 900px;
    margin: 0 auto;
  }

  .twy4dtxzm5nz h2 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 3rem;
    text-align: center;
  }

  .bu9nmsuybnwu {
    background: #1a1a1a;
    border: 1px solid #222;
    padding: 1.5rem 2rem;
    margin-bottom: 1rem;
  }

  .laurkemqty7o {
    font-size: 1.125rem;
    font-weight: 600;
    color: #fff;
    margin-bottom: 0.75rem;
  }

  .dlp5msbxjyzw {
    color: rgba(255,255,255,0.6);
    line-height: 1.7;
  }

  @media (max-width: 1024px) {
    .oduoo1ckcrtp h1 { font-size: 3rem; }
    .wuoxgihooqnh { max-width: 70%; }
    .d1yz8dqz1ovl { flex-direction: column !important; min-height: auto; }
    .luajenna5dki { width: 100%; height: 50vh; }
    .u0g5g6yhx29x { width: 100%; padding: 3rem 2rem; }
    .d1yz8dqz1ovl h2 { font-size: 2rem; }
  }

  @media (max-width: 768px) {
    .oduoo1ckcrtp h1 { font-size: 2.25rem; }
    .wuoxgihooqnh { max-width: 100%; padding: 0 1.5rem; }
    .nhr1fnftzzhn { display: none; }
    .p6sbz4gs5u7s { padding: 1rem 1.5rem; }
    .q7yazzppv3mu { margin-left: 0; margin-top: 1rem; display: block; }
  }
`

export default function FullWidthTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="blbue7caqhql">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="p6sbz4gs5u7s">
        <a href="/" className="t4l3kez1t6f0">
          {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '36px'}} /> : siteName}
        </a>
        <nav className="nhr1fnftzzhn">
          <a href="/">Home</a>
          {site.pages?.map((p, i) => (
            <a key={i} href={`/${p.slug}`}>{p.title}</a>
          ))}
          {site.redirect_link && (
            <a href={site.redirect_link} className="dpg089icem7m" style={{padding: '0.6rem 1.5rem', fontSize: '0.85rem'}}>
              {site.register_text || 'Sign Up'}
            </a>
          )}
        </nav>
      </header>

      <section className="oduoo1ckcrtp">
        {page.hero_image?.url && (
          <div className="ijd84lcww9l1" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="ej9xft62l3k4" />
        <div className="wuoxgihooqnh">
          {page.hero_badge && <span className="pacnghggiwdu">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          <div>
            {page.cta_text && page.cta_link && (
              <a href={page.cta_link} className="dpg089icem7m">{page.cta_text}</a>
            )}
            {site.login_text && site.redirect_link && (
              <a href={site.redirect_link} className="dpg089icem7m q7yazzppv3mu">{site.login_text}</a>
            )}
          </div>
        </div>
      </section>

      {page.content && (
        <div className="tipj6uc3b2oy">
          <div className="vcyzaxstlib0" dangerouslySetInnerHTML={{ __html: page.content }} />
        </div>
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="d1yz8dqz1ovl">
          {section.image?.url ? (
            <div className="luajenna5dki" style={{ backgroundImage: `url(${section.image.url})` }} />
          ) : (
            <div className="luajenna5dki" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }} />
          )}
          <div className="u0g5g6yhx29x">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="vvaomx92iylk" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="dpg089icem7m">{section.cta_text}</a>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <section className="twy4dtxzm5nz">
          <div className="kt7qxr9y5lkc">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="bu9nmsuybnwu">
                <div className="laurkemqty7o">{item.question}</div>
                <div className="dlp5msbxjyzw">{item.answer}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="ncnvylohqejc">
        <p className="edny321uiphn">
          {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
        </p>
      </footer>
    </div>
  )
}
