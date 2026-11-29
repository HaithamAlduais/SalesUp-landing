import { useLang } from './i18n'
import { usePageTheme } from './theme'
import { MegaLogoFx } from '../components/CardFx'
import social1 from '../assets/social-1.webp'
import social2 from '../assets/social-2.webp'
import social3 from '../assets/social-3.webp'
import social4 from '../assets/social-4.webp'
import social5 from '../assets/social-5.webp'

const SOCIALS = [
  { src: social1, label: 'Snapchat', href: 'https://www.snapchat.com/add/salesupsa' },
  { src: social2, label: 'X', href: 'https://x.com/SalesUpsa' },
  { src: social3, label: 'TikTok', href: 'https://www.tiktok.com/@salesup.sa' },
  { src: social4, label: 'Instagram', href: 'https://www.instagram.com/salesup.sa' },
  { src: social5, label: 'LinkedIn', href: 'https://www.linkedin.com/company/salesupsa' },
]

/* office location — the pin the client shared. The embed URL needs no
   API key; the wrapper link opens the place page in Google Maps. */
const OFFICE = {
  lat: 24.8224917,
  lng: 46.7907162,
  link: 'https://maps.app.goo.gl/5sCQKCrstpm5miXbA',
}

/* `minimal`: the slim footer of standalone pages — brand, legal line
   and the closing block, no site links. `map`: the office map, which
   only the home and services pages show (client, Sep 30) */
export function Footer({ minimal = false, map = false }: { minimal?: boolean; map?: boolean }) {
  const { L, lang } = useLang()
  const { dark } = usePageTheme()
  const mapSrc = `https://maps.google.com/maps?q=${OFFICE.lat},${OFFICE.lng}&z=16&hl=${lang}&output=embed`

  return (
    <footer className={minimal ? 'site-footer site-footer--minimal' : 'site-footer'} id="footer">
      <button
        className="to-top"
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={L('العودة إلى الأعلى', 'Back to top')}
        title={L('العودة إلى الأعلى', 'Back to top')}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5m0 0-6 6m6-6 6 6" />
        </svg>
      </button>

      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            {/* the living-glass wordmark, brand-logo sized */}
            <div className="footer-logo-fx" role="img" aria-label="SalesUp">
              <div className="footer-logo-fx-inner">
                <MegaLogoFx dark={dark} />
              </div>
            </div>
          </div>

          {minimal ? null : <>
          <nav className="footer-col" aria-label={L('روابط', 'Links')}>
            <p className="footer-head">{L('روابط', 'Links')}</p>
            <a className="footer-link" href="/">{L('الرئيسية', 'Home')}</a>
            <a className="footer-link" href="/#about">{L('من نحن', 'About Us')}</a>
            <a className="footer-link" href="/services">{L('الخدمات', 'Services')}</a>
            <a className="footer-link" href="/#sectors">{L('القطاعات', 'Sectors')}</a>
            <a className="footer-link" href="/#process">{L('ليش سيلز أب؟', 'Why SalesUp?')}</a>
            <a className="footer-link" href="/blog">{L('المدونة', 'Blog')}</a>
          </nav>

          <div className="footer-col">
            <p className="footer-head">{L('تواصل معنا', 'Contact Us')}</p>
            <div className="footer-block">
              <a
                className="footer-link footer-address"
                href={OFFICE.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{L('حي المونسية – الرياض', 'Al Munsiyah District – Riyadh')}</span>
                <span>{L('المملكة العربية السعودية', 'Saudi Arabia')}</span>
              </a>
            </div>
            <div className="footer-block">
              <a className="footer-link" href="mailto:hi@salesup.sa">hi@salesup.sa</a>
              <a
                className="footer-link"
                href="https://wa.me/966538136228"
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
              >
                +966 53 813 6228
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label={L('اكتشف', 'Discover')}>
            <p className="footer-head">{L('اكتشف', 'Discover')}</p>
            <a className="footer-link" href="/platform/business">{L('الحلول الرقمية', 'Digital Solutions')}</a>
            <a className="footer-link" href="/jobs">{L('انضم لنا', 'Join Us')}</a>
            <a className="footer-link" href="/#contact">{L('استشارة مجانية', 'Free Consultation')}</a>
          </nav>
          </>}
        </div>

        {/* office map: the iframe stays interactive (pan/zoom), and the
            overlaid link opens the place in Google Maps. Lazy so the
            embed never costs the initial load on any page. */}
        {minimal || !map ? null : <section className="footer-map" aria-label={L('موقع المكتب', 'Office location')}>
          <iframe
            className="footer-map-frame"
            src={mapSrc}
            title={L('موقع مكتب سيلز أب على الخريطة', 'SalesUp office location on the map')}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            className="footer-map-cta"
            href={OFFICE.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            <span>{L('افتح الموقع في خرائط جوجل', 'Open in Google Maps')}</span>
          </a>
        </section>}

        <div className="footer-bottom">
          <p className="copyright">
            {/* the year is isolated so RTL never reorders it mid-sentence */}
            {L('جميع الحقوق محفوظة لسيلز أب ', 'All rights reserved, SalesUp ')}
            <span dir="ltr">© 2026</span>
          </p>
          <div className="footer-legal">
            <a href="https://app.salesup.sa/legal/terms">{L('اتفاقية الخدمة', 'Service Agreement')}</a>
            <span aria-hidden="true">·</span>
            <a href="https://app.salesup.sa/legal/privacy">{L('سياسة الخصوصية', 'Privacy Policy')}</a>
          </div>
        </div>

        {/* closing block: tagline + socials, centered */}
        <div className="footer-end">
          <p className="footer-tagline">
            {L('تمكين المبيعات ، خطوة بخطوة', 'Sales enablement, step by step')}
          </p>
          {/* legal registration numbers — each figure sits in an LTR
              island so RTL never reorders it mid-line */}
          <div className="footer-ids">
            <p>
              {L('رقم السجل التجاري ', 'Commercial Registration ')}
              <span dir="ltr">7038219270</span>
            </p>
            <p>
              {L('الرقم الضريبي ', 'VAT Number ')}
              <span dir="ltr">314622247100003</span>
            </p>
          </div>
          <div className="socials" dir="ltr" aria-label={L('حسابات التواصل الاجتماعي', 'Social media accounts')}>
            {SOCIALS.map((s) => (
              <a
                href={s.href}
                key={s.label}
                aria-label={s.label}
                title={s.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={s.src} alt="" width={22} height={22} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
