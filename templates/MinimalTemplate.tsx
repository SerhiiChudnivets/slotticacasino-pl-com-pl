import React, { useEffect, useState } from 'react'
import Head from 'next/head'
import { renderSeoMarkup } from './seoMarkup'

/**
 * Внутрішні посилання в контенті (поле content з Постмаксу) → просте <a href="/шлях/">текст</a>.
 * Внутрішнє = відносний шлях ("/games/", "#anchor") або повний URL на домен сайту
 * ("https://site.com/games/" → "/games/"). Прибираються target, rel, class та інші атрибути.
 * Посилання на інші сайти лишаються без змін.
 */
function cleanInternalLinks(html: string, siteUrl?: string): string {
  if (!html || !/<a\b/i.test(html)) return html
  const host = String(siteUrl || '')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/[/?#].*$/, '')
    .toLowerCase()

  return html.replace(/<a\b([^>]*)>/gi, (tag, attrs: string) => {
    const hrefMatch = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i)
    if (!hrefMatch) return tag
    const href = (hrefMatch[1] ?? hrefMatch[2] ?? hrefMatch[3] ?? '').trim()

    let path: string | null = null
    if (/^\/(?!\/)/.test(href) || href.startsWith('#')) {
      path = href
    } else if (host) {
      const abs = href.match(/^(?:https?:)?\/\/([^/?#]+)(.*)$/i)
      const linkHost = abs ? abs[1].toLowerCase().replace(/^www\./, '').replace(/:\d+$/, '') : ''
      if (abs && linkHost === host) path = abs[2] || '/'
    }
    if (path === null) return tag // посилання на інший сайт — без змін
    if (!path.startsWith('/') && !path.startsWith('#')) path = `/${path}`
    return `<a href="${path.replace(/"/g, '&quot;')}">`
  })
}

/**
 * Ділить HTML-контент (поле content з Постмаксу) на <section> по H2:
 * кожен H2 верхнього рівня + усе до наступного H2 → <section>. Контент до першого H2 лишається як є.
 * H2, вкладені в інші блоки, не чіпаються. <section> без стилів — візуально нічого не змінюється.
 */
const H2_SECTION_VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
])

function wrapH2Sections(html: string): string {
  if (!html || !/<h2[\s>]/i.test(html)) return html

  // Позиції H2, що стоять на верхньому рівні контенту (глибина вкладеності 0)
  const splitPoints: number[] = []
  const tagRegex = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)\b[^>]*?(\/?)>/g
  let depth = 0
  let match: RegExpExecArray | null

  while ((match = tagRegex.exec(html)) !== null) {
    if (match[0].startsWith('<!--')) continue
    const isClosing = match[1] === '/'
    const tag = match[2].toLowerCase()
    const selfClosing = match[3] === '/' || H2_SECTION_VOID_TAGS.has(tag)

    if (isClosing) {
      depth = Math.max(0, depth - 1)
    } else {
      if (tag === 'h2' && depth === 0) splitPoints.push(match.index)
      if (!selfClosing) depth += 1
    }
  }

  if (splitPoints.length === 0) return html

  let result = html.slice(0, splitPoints[0])
  splitPoints.forEach((start, i) => {
    const end = i + 1 < splitPoints.length ? splitPoints[i + 1] : html.length
    result += `<section>${html.slice(start, end)}</section>`
  })
  return result
}


interface MediaFile {
  id?: number
  name?: string
  url?: string
  alt?: string
  alternativeText?: string
  formats?: any
}

interface MenuItem {
  id?: number
  label: string
  url?: string
  link?: string
  open_in_new_tab?: boolean
  openInNewTab?: boolean
  submenu?: MenuItem[]
}

interface FooterImage {
  id?: number
  link?: string
  alt?: string
  image_alt?: string
  image?: string | MediaFile | MediaFile[] | null
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  hero_badge?: string
  heroBadge?: string
  heroImage?: string | MediaFile | MediaFile[] | null
  hero_image?: string | MediaFile | MediaFile[] | null
  cta_text?: string
  ctaText?: string
  cta_link?: string
  login_text?: string
  register_text?: string
  redirect_link?: string
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  button_text_color?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string
  cta_background?: string
  tagline?: string
  header_menu?: MenuItem[]
  footer_menu?: MenuItem[]
  footer_images?: FooterImage[]
  footerImages?: FooterImage[]
  popup_logo?: any
  popup_text?: string
  popupText?: string
  get_bonus_btn_text?: string
  logo?: any
  [key: string]: any
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: any
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: MenuItem[]
  footer_menu?: MenuItem[]
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  hero_badge?: string
  cta_text?: string
  tagline?: string
  content?: string
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  button_text_color?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string
  cta_background?: string
  main_background_img?: any
  footer_images?: FooterImage[]
  footerImages?: FooterImage[]
  popup_logo?: any
  popup_text?: string
  popupText?: string
  get_bonus_btn_text?: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string
  [key: string]: any
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 100%; }

  body {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: var(--background);
    color: var(--foreground);
    line-height: 1.6;
  }

  .w1by10pmh54d { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }

  .hpk4xmnvfrqs {
    position: sticky; top: 0; z-index: 50;
    background: var(--secondary); backdrop-filter: blur(12px);
  }

  .vme7t8aqo9c0 {
    display: flex; align-items: center; justify-content: space-between; padding: 1rem 0;
  }

  .wpdopy06ht4c { display: flex; align-items: center; gap: 0.5rem; }
  .cqverpm4ab9b { width: 100%; height: 45px; object-fit: contain; }
  .eol2ter6rll9 { font-size: 1.5rem; font-weight: 700; color: var(--primary); text-decoration: none; }
  .qk6jig3j37bh { display: flex; gap: 0.75rem; }

  .t3szbldogse9,
  .wcejzxunkybi {
    display: none; align-items: center; justify-content: center;
    width: 2.5rem; height: 2.5rem; border: 1px solid var(--border);
    border-radius: 0.5rem; background: transparent; color: var(--foreground); cursor: pointer;
  }

  .koffl2cn103v {
    padding: 0.5rem 1.5rem; font-weight: 600; border-radius: calc(var(--radius) * 1);
    cursor: pointer; transition: all 0.3s; border: none; font-size: 0.95rem;
  }
  .uaqsmj5i5pta { background: transparent; border: 1px solid var(--primary); color: var(--primary); }
  .uaqsmj5i5pta:hover { background: var(--primary); color: var(--primary-foreground); }
  .u35b903h9ema { background: var(--button-bg); color: var(--button-text-color); }
  .u35b903h9ema:hover { opacity: 0.9; }
  .cbqxeaq4900o { padding: 1rem 2rem; font-size: 1.125rem; }
  .fp8n7ren8s5o { background: var(--cta-bg); box-shadow: 0 0 30px hsla(var(--button-bg), 0.4); }
  .ipfftd8atqyf .op5xshpd3odm { background: var(--cta-bg); }
  .op5xshpd3odm { color: var(--color-main-btn); box-shadow: 0 0 10px var(--primary); }

  .hbvsktyn49jj {
    display: flex; align-items: center; justify-content: center; gap: 2rem;
    overflow-x: auto; color: var(--primary);
  }
  .hbvsktyn49jj li { list-style-type: none; }
  .dobh9fzj5quj { position: relative; }
  .hl965xv9blgo {
    color: var(--muted-foreground); text-decoration: none; font-weight: 500;
    white-space: nowrap; transition: color 0.3s; display: flex; align-items: center; gap: 0.25rem;
  }
  .hl965xv9blgo:hover { color: var(--primary); }
  .l22k79doi5kp { font-size: 10px; transition: transform 0.3s; }
  .dobh9fzj5quj:hover .l22k79doi5kp { transform: rotate(180deg); }
  .p17q4xk0cenk {
    position: absolute; top: 100%; left: 0; background: var(--secondary);
    border: 1px solid var(--border); border-radius: 8px; padding: 0.5rem 0;
    min-width: 200px; z-index: 1000; opacity: 0; visibility: hidden;
    transform: translateY(-10px); transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
  .dobh9fzj5quj:hover .p17q4xk0cenk { opacity: 1; visibility: visible; transform: translateY(0); }
  .p17q4xk0cenk a {
    display: block; color: var(--muted-foreground); text-decoration: none;
    padding: 0.5rem 1rem; transition: all 0.3s; white-space: nowrap;
  }
  .p17q4xk0cenk a:hover { background: var(--background); color: var(--primary); }

  .vf1tpkn79qu5 {
    position: relative; width: 100%; height: auto; overflow: hidden;
    padding: 5rem; background-size: cover; background-position: center center;
  }
  .wdrj4jkakeme { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .q7dch5d2qez0 { position: absolute; inset: 0; }
  .sntabkxp7381 {
    position: absolute; background: linear-gradient(180deg, rgba(25, 25, 25, 0.00) 0%, #191919 100%);
    height: 30px; width: 100%; bottom: -1px; left: 0; z-index: 1;
  }
  .d1cjp75286ce {
    position: relative; height: 100%; display: flex; flex-direction: column;
    justify-content: center; max-width: 40rem;
  }
  .rwsla4frcy6w {
    display: inline-block; background: rgba(0, 0, 0, 0.8);
    color: var(--primary); padding: 0.25rem 1rem; border-radius: 9999px;
    font-size: 0.875rem; font-weight: 600; margin-bottom: 1rem; width: fit-content;
  }
  .rbw56bl4t50l {
    background: rgba(0, 0, 0, 0.75); padding: 1.5rem; border-radius: 1rem; margin-bottom: 1rem;
  }
  .lveqkc4kjzt5 {
    font-size: 3.5rem; font-weight: 700; color: var(--primary);
    margin-bottom: 1rem; line-height: 1.1;
  }
  .vqya0xwc83oh { font-size: 1.25rem; color: var(--primary); margin-bottom: 0.5rem; }
  .wbtwamupog4l { color: var(--muted-foreground); margin-bottom: 2rem; }

  .sq8trha8er3a { padding: 2rem 0; background: var(--background); }

  .d6c5nyw8qv71 { padding: 0 0 4rem 0; background: var(--background); }
  .d6c5nyw8qv71 .fpxovr8bs71z { line-height: unset; }
  .rciuthdmjfz9 { line-height: 1.25; font-size: 2rem; font-weight: 700; color: var(--primary); text-align: center; }
  .xa6rd0cua64x { display: flex; flex-direction: column; gap: 1.5rem; }
  .m96dmo0hlapn {
    background: var(--card); border-radius: 1.75rem; padding: 1rem; cursor: pointer;
    box-shadow: 0 0 5px var(--primary); transition: all 0.3s ease;
  }
  .gihap4tjc2p5 {
    font-size: 1.125rem; font-weight: 700; color: var(--primary);
    display: flex; justify-content: space-between; align-items: center;
    cursor: pointer; transition: background 0.3s ease;
  }
  .gihap4tjc2p5:hover { background-color: var(--secondary); }
  .o34vsmmn3cz7 {
    padding: 0; color: var(--muted-foreground); line-height: 1.6;
    height: 0; overflow: hidden; opacity: 0;
    transition: height 0.3s ease-out, opacity 0.3s ease-out; max-height: 1000px;
  }
  .o34vsmmn3cz7.j1ltx1736ilp { height: auto; opacity: 1; }
  .fim7uqcw4wbb { display: flex; margin-left: 1rem; transition: transform 0.3s ease; }
  .fim7uqcw4wbb svg { transition: transform 0.3s ease; }
  .fim7uqcw4wbb.j1ltx1736ilp { transform: rotate(180deg); }
  .fpxovr8bs71z {
    max-width: none; margin: 0 auto; padding: 0 2rem; color: var(--foreground);
    line-height: 1.5; font-size: 1rem;
  }
  .fpxovr8bs71z h1, .fpxovr8bs71z h2, .fpxovr8bs71z h3, .fpxovr8bs71z h4 {
    line-height: 1.25;
    color: var(--primary); margin: 1.5rem 0 0.75rem; font-weight: 700; text-align: center;
  }
  .fpxovr8bs71z h1 { font-size: 2.5rem; }
  .fpxovr8bs71z h2 { font-size: 2rem; }
  .fpxovr8bs71z h3 { font-size: 1.5rem; }
  .fpxovr8bs71z p {
    margin-bottom: 1rem; color: var(--muted-foreground);
    line-height: 1.5; font-size: 1rem; font-weight: 200;
  }
  .fpxovr8bs71z a { color: var(--button-bg); text-decoration: underline; }
  .fpxovr8bs71z a:hover { opacity: 0.8; }
  /* Внутрішня перелінковка — кольором заголовків */
  .fpxovr8bs71z a[href^="/"], .fpxovr8bs71z a[href^="#"] { color: var(--primary); }
  .fpxovr8bs71z img {
    display: block; max-width: 100%; height: auto; object-fit: contain; border-radius: 0.5rem;
  }
  .fpxovr8bs71z ul, .fpxovr8bs71z ol {
    margin: 1rem 0; padding-left: 1.25rem; color: var(--muted-foreground);
  }
  .fpxovr8bs71z li { margin-bottom: 0.25rem; }
  .fpxovr8bs71z table {
    width: 100%; border-collapse: separate; border-spacing: 0; margin: 1rem 0;
    background: var(--background); border-radius: 10px; overflow: hidden;
  }
  .fpxovr8bs71z thead th {
    background: var(--secondary); color: var(--primary); text-align: left;
    font-weight: 700; font-size: 1rem; line-height: 1.4; padding: 1rem;
  }
  .fpxovr8bs71z tbody td {
    color: var(--muted-foreground); font-size: 1.05rem; line-height: 1.45;
    padding: 0.95rem 1rem; vertical-align: top; transition: background-color 0.2s ease;
  }
  .fpxovr8bs71z thead tr { border-bottom: 1px solid var(--border); }
  .fpxovr8bs71z tbody tr:not(:last-child) td { border-bottom: 1px solid var(--border); }
  .fpxovr8bs71z tbody tr:hover td {
    background: var(--secondary); box-shadow: inset 0 0 0 9999px rgba(255, 255, 255, 0.06);
    color: var(--foreground);
  }
  .fpxovr8bs71z blockquote {
    border-left: 4px solid var(--primary); padding-left: 1.5rem;
    margin: 1.5rem 0; font-style: italic; color: var(--muted-foreground);
  }

  .ikxxm1g3ket7 {
    background: var(--secondary); border-top: 1px solid var(--border); padding: 2rem 0 7rem 0;
  }
  .ui7r7443ccl3 { display: flex; flex-direction: column; gap: 1.5rem; }
  .jo07dm5d8r09 {
    display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem;
  }
  .fcwxzvoy3hut { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
  .f1yudjvizsv5 { display: flex; align-items: center; line-height: 0; transition: opacity 0.2s ease; }
  .f1yudjvizsv5:hover { opacity: 0.8; }
  .mawnusig8rfj { display: block; max-width: 160px; max-height: 42px; object-fit: contain; }
  .m4rnrfmmyfxa { display: flex; align-items: center; gap: 0.5rem; color: var(--muted-foreground); font-size: 0.875rem; }
  .c9fz64214e8y {
    display: flex; align-items: center; justify-content: center; width: 2.5rem; height: 2.5rem;
    border-radius: 50%; border: 2px solid hsl(0 84% 60%); color: hsl(0 84% 60%);
    font-weight: 700; font-size: 0.875rem;
  }
  .inw3n7dwbi3q { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
  .mn374u9ma0iv {
    color: var(--muted-foreground); text-decoration: none; font-size: 0.875rem; transition: color 0.3s;
  }
  .mn374u9ma0iv:hover { color: var(--primary); }
  .f3bqvg7nnvjy { position: relative; list-style-type: none; }
  .xow3h1l8eu50 {
    position: absolute; top: 100%; left: 0; background: var(--secondary);
    border-radius: 8px; padding: 0.5rem 0; min-width: 160px; z-index: 1000;
    opacity: 0; visibility: hidden; transform: translateY(-10px); transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
  .f3bqvg7nnvjy:hover .xow3h1l8eu50 { opacity: 1; visibility: visible; transform: translateY(0); }
  .xow3h1l8eu50 a {
    display: block; color: var(--muted-foreground); text-decoration: none;
    padding: 0.5rem 1rem; transition: all 0.3s; white-space: nowrap;
  }
  .xow3h1l8eu50 a:hover { background: var(--background); color: var(--primary); }
  .w8dc4pytptq8 { padding-top: 1.5rem; border-top: 1px solid var(--border); text-align: center; }
  .yduzp9tzhvca { color: var(--muted-foreground); font-size: 0.875rem; }

  .ipfftd8atqyf {
    position: fixed; bottom: 0; left: 0; right: 0; z-index: 50;
    background: var(--card); border-top: 1px solid hsla(var(--primary), 0.3);
    box-shadow: 0 -2px 15px var(--primary); animation: slideUp 0.3s ease-out;
  }
  .ipfftd8atqyf.lc4mxlldchjd { display: none; }

  @keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }

  .y7itpsx7b5ec {
    display: flex; align-items: center; justify-content: space-between;
    padding: 1rem; gap: 1rem;
  }

  .xaj9cn75yri5 {
    font-size: 1.125rem; font-weight: 700; color: var(--primary);
    flex: 1; text-align: center;
  }

  .kxo9o69l6mnz { display: flex; align-items: center; gap: 0.5rem; }

  .j3v98sj7ivg2 {
    padding: 0.25rem; color: var(--muted-foreground); background: transparent;
    border: none; cursor: pointer; transition: color 0.3s;
  }
  .j3v98sj7ivg2:hover { color: var(--foreground); }

  /* Mobile: side paddings halved */
  @media (max-width: 768px) {
    .w1by10pmh54d { padding: 0 0.5rem; }
    .v04l3kkyz4ak, .x74jjgliwu1e, .fpxovr8bs71z { padding: 0 1rem; }
    .rbw56bl4t50l { padding: 1.5rem 0.75rem; }
    .wkgkfhe2aqye { left: -0.5rem; }
    .xxfhxiruqann { right: -0.5rem; }
  }

  @media (max-width: 768px) {
    html, body { overflow-x: hidden; }
    .hpk4xmnvfrqs {
      position: fixed; top: 0; left: 0; right: 0;
      backdrop-filter: none; z-index: 6000;
    }
    .hpk4xmnvfrqs + * { margin-top: 150px; }
    .vme7t8aqo9c0 {
      position: relative; flex-direction: column; justify-content: center;
      gap: 0.75rem; padding: 1rem 3.25rem 1rem;
    }
    .vme7t8aqo9c0 .wpdopy06ht4c { justify-content: center; }
    .qk6jig3j37bh { justify-content: center; flex-wrap: wrap; order: 2; }
    .t3szbldogse9 {
      display: flex; position: absolute; top: 1rem; right: 0; z-index: 1001;
    }
    .nym2pyu8ed9m {
      position: fixed; top: 0; right: -100%; bottom: 0;
      width: min(82vw, 320px); height: 100vh; min-height: 100dvh; max-height: 100dvh;
      padding: 4.5rem 1.25rem 1.25rem;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
      border-left: 1px solid var(--border);
      box-shadow: -18px 0 40px rgba(0, 0, 0, 0.35);
      transition: right 0.25s ease; z-index: 5000; isolation: isolate; overflow-y: auto;
    }
    .nym2pyu8ed9m::before {
      content: ''; position: absolute; inset: 0;
      background: color-mix(in srgb, var(--secondary) 92%, #000); z-index: -1;
    }
    .nym2pyu8ed9m.j1ltx1736ilp { right: 0; }
    .wcejzxunkybi { display: flex; position: absolute; top: 1rem; right: 1rem; }
    .hbvsktyn49jj {
      flex-direction: column; align-items: flex-start; justify-content: flex-start;
      gap: 1rem; overflow: visible; position: relative; z-index: 1;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
    }
    .dobh9fzj5quj { width: 100%; }
    .hl965xv9blgo { width: 100%; font-size: 1.05rem; }
    .p17q4xk0cenk {
      position: static; min-width: 0; margin-top: 0.5rem; padding: 0 0 0 1rem;
      background: transparent; border: 0; border-radius: 0; box-shadow: none;
      opacity: 1; visibility: visible; transform: none;
    }
    .vf1tpkn79qu5 { padding: 2rem 1rem; }
    .lveqkc4kjzt5 { font-size: 2.5rem; }
    .y7itpsx7b5ec { padding: 1rem 0; }
    .y7itpsx7b5ec .cqverpm4ab9b { height: 30px; }
    .xaj9cn75yri5 { font-size: 0.775rem; }
    .y7itpsx7b5ec .koffl2cn103v { font-size: 0.75rem; }
    .fpxovr8bs71z { font-size: 1rem; }
    .fpxovr8bs71z table { overflow-x: auto; white-space: nowrap; display: block; text-align: left; }
    .fpxovr8bs71z img {
      float: none !important; margin: 1.25rem auto !important;
      max-width: 100%; height: auto;
    }
    .qk6jig3j37bh .koffl2cn103v { padding: 0.375rem 1rem; font-size: 0.875rem; }
  }
`

export default function MinimalTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const data: SiteData = require('../data.json')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [isPopupDismissed, setIsPopupDismissed] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)

  const getMediaUrl = (media?: MediaFile | MediaFile[] | string | null) => {
    if (!media) return ''
    if (typeof media === 'string') return media
    if (Array.isArray(media) && media.length > 0) return media[0].url || ''
    if (typeof media === 'object' && 'url' in media) return media.url || ''
    return ''
  }

  const getMediaAlt = (media?: MediaFile | MediaFile[] | string | null, fallback = '') => {
    if (!media) return fallback
    if (typeof media === 'string') return fallback
    if (Array.isArray(media)) return getMediaAlt(media[0], fallback)
    return media.alt || media.alternativeText || media.name || fallback
  }

  const normalizeUrl = (url?: string) => {
    if (!url) return '#'
    if (/^https?:\/\//i.test(url)) return url
    return `https://${url}`
  }

  const getHtmlHeadContent = () => {
    const pageSlug = page.slug?.replace(/^\/|\/$/g, '')
    const sourcePage = Array.isArray(data.pages)
      ? data.pages.find((item) => item.slug?.replace(/^\/|\/$/g, '') === pageSlug)
      : undefined
    const pageHtmlHead = [sourcePage?.htmlHead, sourcePage?.html_head, sourcePage?.htmlhead, page.htmlHead, page.html_head, page.htmlhead]
      .find((value) => typeof value === 'string' && value.trim())
    const dataHtmlHead = [data.html_head, data.htmlHead, data.htmlhead]
      .find((value) => typeof value === 'string' && value.trim())

    return pageHtmlHead || dataHtmlHead || ''
  }

  const extractMetaDescription = (html: string): string => {
    if (!html) return ''
    const descriptionMatch =
      html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i) ||
      html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i)
    return descriptionMatch?.[1]?.trim() || ''
  }

  const renderHeadTags = (html: string) => {
    const normalizeAttributeName = (name: string) => {
      if (name === 'charset') return 'charSet'
      if (name === 'http-equiv') return 'httpEquiv'
      if (name === 'crossorigin') return 'crossOrigin'
      return name
    }

    const parseAttributes = (source: string) => {
      const attrs: Record<string, string | boolean> = {}
      const attrRegex = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
      let match: RegExpExecArray | null

      while ((match = attrRegex.exec(source)) !== null) {
        const name = normalizeAttributeName(match[1].toLowerCase())
        attrs[name] = match[2] ?? match[3] ?? match[4] ?? true
      }

      return attrs
    }

    const tags: React.ReactNode[] = []
    const seenHeadTags = new Set<string>()
    const tagRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>|<(meta|link)\b([^>]*)\/?>/gi
    let match: RegExpExecArray | null

    while ((match = tagRegex.exec(html)) !== null) {
      const isScript = match[1] !== undefined
      const tagName = isScript ? 'script' : match[3]?.toLowerCase()
      const attrs = parseAttributes(isScript ? match[1] : match[4])
      const key = tags.length

      if (tagName === 'meta') {
        const metaName = typeof attrs.name === 'string' ? attrs.name.toLowerCase() : ''
        const metaProperty = typeof attrs.property === 'string' ? attrs.property.toLowerCase() : ''
        const metaHttpEquiv = typeof attrs.httpEquiv === 'string' ? attrs.httpEquiv.toLowerCase() : ''
        const metaContent = typeof attrs.content === 'string' ? attrs.content.toLowerCase() : ''
        const metaKey = metaName || metaProperty || metaHttpEquiv || (attrs.charSet ? 'charset' : '')
        const metaDedupKey = metaKey ? `meta:${metaKey}:${metaContent}` : `meta:${key}`
        if (metaName === 'description') continue
        if (seenHeadTags.has(metaDedupKey)) continue
        seenHeadTags.add(metaDedupKey)
        tags.push(<meta key={metaDedupKey} {...attrs} />)
      }

      if (tagName === 'link') {
        const linkRel = typeof attrs.rel === 'string' ? attrs.rel.toLowerCase() : ''
        const linkHreflang = typeof attrs.hrefLang === 'string' ? attrs.hrefLang : typeof attrs.hreflang === 'string' ? attrs.hreflang : ''
        const linkKey = linkRel === 'canonical' ? 'link:canonical' : `link:${linkRel}:${linkHreflang.toLowerCase()}:${attrs.href || key}`
        if (seenHeadTags.has(linkKey)) continue
        seenHeadTags.add(linkKey)
        tags.push(<link key={linkKey} {...attrs} />)
      }

      if (tagName === 'script') {
        tags.push(
          <script
            key={key}
            {...attrs}
            dangerouslySetInnerHTML={{ __html: match[2] || '' }}
          />
        )
      }
    }

    return tags
  }

  const htmlHeadContent = getHtmlHeadContent()
  const mainBackground = page.main_background || site.main_background || '#1a202c'
  const secondaryBackground = page.secondary_background || site.secondary_background || '#2d3748'
  const buttonBackground = page.button_background || site.button_background || '#f59e0b'
  const ctaBackground = page.cta_background || site.cta_background || buttonBackground
  const buttonText = page.button_text || site.button_text || '#1a202c'
  const buttonTextColor = page.button_text_color || site.button_text_color || page.button_text || site.button_text || '#1a202c'
  const textColor = page.text_color || site.text_color || '#f7fafc'
  const colorHighlightText = page.color_highlight_text || site.color_highlight_text || '#f59e0b'
  const colorMainBtnText = page.color_main_btn_text || site.color_main_btn_text || '#fff'
  const siteName = site.site_name || site.name || 'LuckySpin'
  const pageSeoDescription = page.seoDescription || page.seo_description || site.seoDescription || site.seo_description || ''
  const pageSeoTitle = page.seoTitle || page.seo_title || site.seoTitle || site.seo_title || ''
  const metaDescription = pageSeoDescription || extractMetaDescription(htmlHeadContent)
  const heroTitle = page.heroTitle || page.hero_title || site.heroTitle || site.hero_title || page.title || siteName
  const heroSubtitle = page.heroSubtitle || page.hero_subtitle || site.heroSubtitle || site.hero_subtitle || ''
  const pageHeroBadge = Object.prototype.hasOwnProperty.call(page, 'heroBadge') ? page.heroBadge : page.hero_badge
  const heroBadge = typeof pageHeroBadge === 'string' ? pageHeroBadge.trim() : ''
  const pageCtaText = [page.ctaText, page.cta_text].find((value) => typeof value === 'string' && value.trim())
  const ctaText = pageCtaText || site.ctaText || site.cta_text || ''
  const redirectLink = page.cta_link || page.redirect_link || site.redirect_link || '/'
  const loginText = page.login_text || site.login_text
  const registerText = page.register_text || site.register_text
  const headerMenu = Array.isArray(page.header_menu) && page.header_menu.length > 0 ? page.header_menu : site.header_menu || []
  const footerMenu = Array.isArray(page.footer_menu) && page.footer_menu.length > 0 ? page.footer_menu : site.footer_menu || []
  const urlSite = site.url || '/'
  const year = new Date().getFullYear()

  useEffect(() => {
    const handleScroll = () => {
      if (!isPopupDismissed && window.scrollY > window.innerHeight * 0.5) {
        setShowPopup(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isPopupDismissed])

  const faqTitle = page.faqTitle || page.faq_title || site.faqTitle || site.faq_title
  const pageFaqs = Array.isArray(page.faq) ? page.faq : Array.isArray(page.FAQ) ? page.FAQ : []
  const siteFaqs = Array.isArray(site.faq) ? site.faq : Array.isArray(site.FAQ) ? site.FAQ : []
  const faqs: { id?: number; question: string; answer: string }[] = pageFaqs.length > 0 ? pageFaqs : siteFaqs


  const replaceVariables = (content: string): string => {
    if (!content) return content
    return content.replace(/\{\{([^}]+)\}\}/g, (match, variableName) => {
      const trimmedName = variableName.trim()
      const pageValue = page[trimmedName]
      const siteValue = site[trimmedName]

      if (pageValue !== undefined && pageValue !== null) return String(pageValue)
      if (siteValue !== undefined && siteValue !== null) return String(siteValue)
      return match
    })
  }

  const contentSource = page.content || site.content || ''
  const processedContent = contentSource ? replaceVariables(contentSource) : ''
  const backgroundImage = getMediaUrl(page.heroImage || page.hero_image || site.heroImage || site.hero_image || site.main_background_img)
  const popupLogoSource = page.popup_logo || site.popup_logo
  const popupLogo = getMediaUrl(popupLogoSource)
  const pagePopupText = [page.popupText, page.popup_text].find((value) => typeof value === 'string' && value.trim())
  const sitePopupText = [site.popupText, site.popup_text].find((value) => typeof value === 'string' && value.trim())
  const popupText = pagePopupText || sitePopupText || page.tagline || site.tagline || ''
  const popupButtonText = pageCtaText || page.get_bonus_btn_text || site.get_bonus_btn_text || ctaText
  const footerImagesSource = Array.isArray(page.footer_images) && page.footer_images.length > 0
    ? page.footer_images
    : Array.isArray(page.footerImages) && page.footerImages.length > 0
      ? page.footerImages
      : Array.isArray(site.footer_images) && site.footer_images.length > 0
        ? site.footer_images
        : site.footerImages || []
  const footerImages = footerImagesSource
    .map((item, index) => ({
      ...item,
      imageUrl: getMediaUrl(item.image || undefined),
      imageAlt: item.alt || item.image_alt || getMediaAlt(item.image || undefined, `Footer certification ${index + 1}`),
    }))
    .filter((item) => item.imageUrl)

  const dynamicStyles = `
    :root {
      --background: ${mainBackground};
      --foreground: ${textColor};
      --card: ${secondaryBackground};
      --primary: ${colorHighlightText};
      --primary-foreground: ${buttonText};
      --secondary: ${secondaryBackground};
      --muted: ${mainBackground};
      --muted-foreground: ${textColor}cc;
      --border: ${colorHighlightText}33;
      --radius: 0.5rem;
      --button-bg: ${buttonBackground};
      --cta-bg: ${ctaBackground};
      --button-text: ${buttonText};
      --button-text-color: ${buttonTextColor};
      --color-main-btn: ${colorMainBtnText};
    }
  `

  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{pageSeoTitle || page.title || site.site_name || site.name}</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
        <meta name="robots" content={site.allow_indexing ? 'index,follow' : 'noindex,nofollow'} />
        {htmlHeadContent && renderHeadTags(htmlHeadContent)}
        {renderSeoMarkup({
          data,
          isHomepage: Boolean(page.isHomepage),
          slug: page.slug,
          title: pageSeoTitle || page.title || site.site_name || site.name,
          description: metaDescription,
          h1: heroTitle,
          logoSize: site.logo_size,
          pageName: page.title,
          lang: page.lang || data.language_code,
          image: page.heroImage || page.hero_image || data.main_background_img,
          createdAt: page.createdAt,
          updatedAt: page.updatedAt,
          htmlHead: htmlHeadContent,
          faqs,
          faqSchema: Boolean(site.faq_schema),
        })}
      </Head>
      <style dangerouslySetInnerHTML={{ __html: dynamicStyles }} />
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <div>
        <header className="hpk4xmnvfrqs">
          <div className="w1by10pmh54d">
            <div className="vme7t8aqo9c0">
              <div className="wpdopy06ht4c">
                <a href={normalizeUrl(urlSite)}>
                  {getMediaUrl(page.logo || site.logo) ? (
                    <img src={getMediaUrl(page.logo || site.logo)} alt={getMediaAlt(page.logo, getMediaAlt(site.logo, siteName))} className="cqverpm4ab9b" />
                  ) : (
                    <span className="eol2ter6rll9">{siteName}</span>
                  )}
                </a>
              </div>
              <nav className={`nym2pyu8ed9m ${isMobileMenuOpen ? 'j1ltx1736ilp' : ''}`}>
                <button
                  type="button"
                  className="wcejzxunkybi"
                  aria-label="Close menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <ul className="hbvsktyn49jj">
                  {headerMenu.map((item, index) => (
                    <li key={item.id || index} className="dobh9fzj5quj">
                      <a href={item.link && item.link.trim() ? item.link : redirectLink} className="hl965xv9blgo">
                        {item.label}
                        {item.submenu && item.submenu.length > 0 && <span className="l22k79doi5kp">{'\u25BC'}</span>}
                      </a>
                      {item.submenu && item.submenu.length > 0 && (
                        <div className="p17q4xk0cenk">
                          {item.submenu.map((subitem, subindex) => (
                            <a
                              key={subitem.id || subindex}
                              href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                            >
                              {subitem.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="qk6jig3j37bh">
                {loginText && (
                  <button className="koffl2cn103v uaqsmj5i5pta" onClick={() => { window.location.href = redirectLink }}>
                    {loginText}
                  </button>
                )}
                {registerText && (
                  <button className="koffl2cn103v u35b903h9ema" onClick={() => { window.location.href = redirectLink }}>
                    {registerText}
                  </button>
                )}
              </div>
              <button
                type="button"
                className="t3szbldogse9"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <main>
        <section
          className="vf1tpkn79qu5"
          style={{
            backgroundImage: backgroundImage
              ? `url(${backgroundImage})`
              : `linear-gradient(135deg, var(--secondary) 0%, var(--background) 100%)`,
          }}
        >
          <div className="sntabkxp7381"></div>
          <div className="wdrj4jkakeme"></div>
          <div className="q7dch5d2qez0"></div>
          <div className="w1by10pmh54d">
            <div className="d1cjp75286ce">
              {heroBadge && <span className="rwsla4frcy6w">{heroBadge}</span>}
              <div className="rbw56bl4t50l">
                <h1 className="lveqkc4kjzt5">{heroTitle}</h1>
                {heroSubtitle && <p className="vqya0xwc83oh">{heroSubtitle}</p>}
                {(page.tagline || site.tagline) && (
                  <p className="wbtwamupog4l">{page.tagline || site.tagline}</p>
                )}
              </div>
              {ctaText && (
                <button
                  className="koffl2cn103v u35b903h9ema cbqxeaq4900o fp8n7ren8s5o op5xshpd3odm"
                  onClick={() => { window.location.href = redirectLink }}
                >
                  {ctaText}
                </button>
              )}
            </div>
          </div>
        </section>

        {processedContent && (
          <section className="sq8trha8er3a">
            <div className="w1by10pmh54d">
              <div className="fpxovr8bs71z" dangerouslySetInnerHTML={{ __html: wrapH2Sections(cleanInternalLinks(processedContent, data.url || data.name)) }} />
            </div>
          </section>
        )}

        {faqs.length > 0 && (
          <section id="faq" className="d6c5nyw8qv71">
            <div className="w1by10pmh54d">
              <div className="fpxovr8bs71z">
                {faqTitle && <h2 className="rciuthdmjfz9">{faqTitle}</h2>}
                <div className="xa6rd0cua64x">
                  {faqs.map((item, index) => {
                    const isOpen = openFaqIndex === index
                    return (
                      <div key={item.id || index} className="m96dmo0hlapn">
                        <div className="gihap4tjc2p5" onClick={() => setOpenFaqIndex(isOpen ? null : index)}>
                          {item.question}
                          <span className={`fim7uqcw4wbb ${isOpen ? 'j1ltx1736ilp' : ''}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m6 9 6 6 6-6"></path>
                            </svg>
                          </span>
                        </div>
                        <div className={`o34vsmmn3cz7 ${isOpen ? 'j1ltx1736ilp' : ''}`}>{item.answer}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        </main>

        <footer className="ikxxm1g3ket7">
          <div className="w1by10pmh54d">
            <div className="ui7r7443ccl3">
              <div className="jo07dm5d8r09">
                <div className="wpdopy06ht4c">
                  <a href={normalizeUrl(urlSite)}>
                    {getMediaUrl(page.logo || site.logo) ? (
                      <img src={getMediaUrl(page.logo || site.logo)} alt={getMediaAlt(page.logo, getMediaAlt(site.logo, siteName))} className="cqverpm4ab9b" />
                    ) : (
                      <span className="eol2ter6rll9">{siteName}</span>
                    )}
                  </a>
                </div>
                <div className="fcwxzvoy3hut">
                  {footerImages.length > 0 ? (
                    footerImages.map((item, index) => (
                      <a key={item.id || index} href={item.link || '#'} className="f1yudjvizsv5" target="_blank" rel="nofollow">
                        <img src={item.imageUrl} alt={item.imageAlt} className="mawnusig8rfj" />
                      </a>
                    ))
                  ) : (
                    <>
                      <div className="m4rnrfmmyfxa">FairPlay</div>
                      <div className="c9fz64214e8y">18+</div>
                    </>
                  )}
                </div>
                <div className="inw3n7dwbi3q">
                  {footerMenu.map((item, index) => (
                    <div key={item.id || index} className="f3bqvg7nnvjy">
                      <a
                        href={item.link && item.link.trim() ? item.link : redirectLink}
                        className="mn374u9ma0iv"
                      >
                        {item.label}
                      </a>
                      {item.submenu && item.submenu.length > 0 && (
                        <div className="xow3h1l8eu50">
                          {item.submenu.map((subitem, subindex) => (
                            <a
                              key={subitem.id || subindex}
                              href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                            >
                              {subitem.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="w8dc4pytptq8">
                <p className="yduzp9tzhvca">
                  {site.footer_text || `© ${year}. All rights reserved. ${siteName}.`}
                </p>
              </div>
            </div>
          </div>
        </footer>

        {(popupText || popupButtonText || popupLogo) && (
          <div className={`ipfftd8atqyf ${showPopup ? '' : 'lc4mxlldchjd'}`}>
            <div className="w1by10pmh54d">
              <div className="y7itpsx7b5ec">
                {popupLogo && (
                  <div className="wpdopy06ht4c">
                    <img src={popupLogo} alt={getMediaAlt(page.popup_logo, getMediaAlt(site.popup_logo, 'Logo'))} className="cqverpm4ab9b" />
                  </div>
                )}
                {popupText && <div className="xaj9cn75yri5">{popupText}</div>}

                <div className="kxo9o69l6mnz">
                  {popupButtonText && (
                    <button
                      className="koffl2cn103v u35b903h9ema op5xshpd3odm"
                      onClick={() => { window.location.href = redirectLink }}
                    >
                      {popupButtonText}
                    </button>
                  )}
                  <button
                    className="j3v98sj7ivg2"
                    onClick={() => {
                      setShowPopup(false)
                      setIsPopupDismissed(true)
                    }}
                  >
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
