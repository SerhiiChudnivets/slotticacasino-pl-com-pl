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
  .m1p5o7ui8qqm {
    font-family: 'Georgia', 'Times New Roman', serif;
    background: #fafafa;
    color: #333;
    min-height: 100vh;
  }

  .v4e1yumlykd6 {
    background: #fff;
    border-bottom: 1px solid #eee;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .vbiyrhrj25vq {
    max-width: 700px;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .za3zxfmhb7s2 {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.25rem;
    font-weight: 700;
    color: #1a1a1a;
    text-decoration: none;
  }

  .ncnn4lq1gt6g {
    display: flex;
    gap: 1.5rem;
  }

  .ncnn4lq1gt6g a {
    color: #666;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s;
  }

  .ncnn4lq1gt6g a:hover {
    color: #1a1a1a;
  }

  .phkx3kxxetg7 {
    max-width: 700px;
    margin: 0 auto;
    padding: 3rem 1.5rem;
  }

  .po1r5txdz8z2 {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #eee;
  }

  .ft9m5mj74ko6 {
    display: inline-block;
    background: #f0f0f0;
    color: #666;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }

  .phkx3kxxetg7 h1 {
    font-size: 2.5rem;
    line-height: 1.2;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 400;
  }

  .payvtdslds25 {
    font-size: 1.25rem;
    color: #666;
    line-height: 1.6;
    font-style: italic;
  }

  .jy0elswn0pkh {
    width: 100%;
    margin: 2rem 0;
    border-radius: 8px;
  }

  .dhdrjqlrhr8t {
    font-size: 1.125rem;
    line-height: 1.9;
    color: #444;
  }

  .dhdrjqlrhr8t h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin: 3rem 0 1.5rem;
    font-weight: 400;
  }

  .dhdrjqlrhr8t h3 {
    font-size: 1.375rem;
    color: #1a1a1a;
    margin: 2.5rem 0 1rem;
    font-weight: 600;
  }

  .dhdrjqlrhr8t p {
    margin-bottom: 1.75rem;
  }

  .dhdrjqlrhr8t a {
    color: #0066cc;
    text-decoration: underline;
  }

  .dhdrjqlrhr8t blockquote {
    border-left: 3px solid #ddd;
    padding-left: 1.5rem;
    margin: 2rem 0;
    font-style: italic;
    color: #666;
  }

  .dhdrjqlrhr8t ul, .dhdrjqlrhr8t ol {
    margin: 1.5rem 0;
    padding-left: 1.5rem;
  }

  .dhdrjqlrhr8t li {
    margin-bottom: 0.75rem;
  }

  .dhdrjqlrhr8t img {
    max-width: 100%;
    border-radius: 8px;
    margin: 2rem 0;
  }

  .z6uedhbqznk6 {
    margin: 3rem 0;
    padding: 2rem;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  }

  .z6uedhbqznk6 h2 {
    font-size: 1.5rem;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 600;
    font-family: 'Space Grotesk', sans-serif;
  }

  .s4h0m9c1gbx4 {
    color: #555;
    line-height: 1.8;
  }

  .z6uedhbqznk6 img {
    width: 100%;
    border-radius: 8px;
    margin-top: 1.5rem;
  }

  .w1dc8fgjeuo7 {
    display: inline-block;
    background: #1a1a1a;
    color: #fff;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
    text-decoration: none;
    margin-top: 1rem;
    transition: background 0.3s;
  }

  .w1dc8fgjeuo7:hover {
    background: #333;
  }

  .u22j5xi6b687 {
    background: #fff;
    border-top: 1px solid #eee;
    padding: 2rem;
    text-align: center;
    color: #999;
    font-size: 0.875rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .rum31dy4d9se {
    margin: 3rem 0;
  }

  .rum31dy4d9se h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin-bottom: 1.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .mi7p6srms6z2 {
    padding: 1.5rem 0;
    border-bottom: 1px solid #eee;
  }

  .xhv19vk78aeb {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .qj7f3oi31fna {
    color: #555;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .phkx3kxxetg7 h1 { font-size: 1.75rem; }
    .dhdrjqlrhr8t { font-size: 1rem; }
    .ncnn4lq1gt6g { display: none; }
  }
`

export default function BlogTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="m1p5o7ui8qqm">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="v4e1yumlykd6">
        <div className="vbiyrhrj25vq">
          <a href="/" className="za3zxfmhb7s2">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '32px'}} /> : siteName}
          </a>
          <nav className="ncnn4lq1gt6g">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <article className="phkx3kxxetg7">
        <header className="po1r5txdz8z2">
          {page.hero_badge && <span className="ft9m5mj74ko6">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p className="payvtdslds25">{page.hero_subtitle}</p>}
        </header>

        {page.hero_image?.url && (
          <img src={page.hero_image.url} alt={getMediaAlt(page.hero_image, page.title)} className="jy0elswn0pkh" />
        )}

        {page.content && (
          <div className="dhdrjqlrhr8t" dangerouslySetInnerHTML={{ __html: page.content }} />
        )}

        {page.sections?.map((section, index) => (
          <div key={section.id || index} className="z6uedhbqznk6">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="s4h0m9c1gbx4" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.image?.url && <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="w1dc8fgjeuo7">{section.cta_text}</a>
            )}
          </div>
        ))}

        {page.cta_text && page.cta_link && (
          <div style={{textAlign: 'center', marginTop: '3rem'}}>
            <a href={page.cta_link} className="w1dc8fgjeuo7">{page.cta_text}</a>
          </div>
        )}
        {page.FAQ && page.FAQ.length > 0 && (
          <div className="rum31dy4d9se">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="mi7p6srms6z2">
                <div className="xhv19vk78aeb">{item.question}</div>
                <div className="qj7f3oi31fna">{item.answer}</div>
              </div>
            ))}
          </div>
        )}
      </article>

      <footer className="u22j5xi6b687">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}`}
      </footer>
    </div>
  )
}
