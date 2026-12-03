import { Eyebrow, getWhatsAppUrl } from "./ui";

export default function JournalFooter({
  palaceImage,
  craftImage,
  giftingImage,
  journalImage,
}) {
  return (
    <>
      <section className="journal section">
        <header className="journal__header reveal">
          <div>
            <Eyebrow>07 · On The Road</Eyebrow>
            <h2>
              The World of <em>YESME.</em>
            </h2>
          </div>
          <div>
            <span>@yesme.premium</span>
          </div>
        </header>
        <div className="journal__grid reveal">
          <figure className="journal__item journal__item--one">
            <img src={palaceImage} alt="YESME Lavender car air freshener" />
            <figcaption>Twilight Drive · Lavender</figcaption>
          </figure>
          <figure className="journal__item journal__item--two">
            <img src={craftImage} alt="YESME Vanilla car air freshener" />
            <figcaption>Warm Comfort · Vanilla</figcaption>
          </figure>
          <figure className="journal__item journal__item--three">
            <img src={giftingImage} alt="YESME Orange car air freshener" />
            <figcaption>Golden Hour · Orange</figcaption>
          </figure>
          <figure className="journal__item journal__item--four">
            <img src={journalImage} alt="YESME Lemonade car air freshener" />
            <figcaption>Sunlit Miles · Lemonade</figcaption>
          </figure>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer__top reveal">
          <Eyebrow light>Retail &amp; Wholesale Enquiries</Eyebrow>
          <h2>
            Let freshness begin
            <br />
            <em>the journey.</em>
          </h2>
          <a
            className="circle-link"
            href={getWhatsAppUrl("Hello YESME, I would like to get in touch.")}
            target="_blank"
            rel="noreferrer"
          >
            Get in touch <span>↗</span>
          </a>
        </div>
        <div className="footer__columns">
          <div>
            <a className="footer__brand" href="#home">
              <img
                src="/logo/image.png"
                alt="YESME — You asked for luxury, we answered YESME"
                className="footer__logo"
              />
            </a>
            <p>
              You asked for luxury,
              <br />
              we answered YESME.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="#heritage">Story</a>
            <a href="#fragrances">The Fragrance Collection</a>
            <a href="#craft">Our Craft</a>
          </div>
          <div>
            <h4>Connect</h4>
            <a href="https://www.instagram.com/yesme.premium/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a
              href={getWhatsAppUrl("Hello YESME, I have a wholesale enquiry.")}
              target="_blank"
              rel="noreferrer"
            >
              Wholesale Enquiry
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp: 96454 35555
            </a>
          </div>
          <div>
            <h4>Newsletter</h4>
            <p>New scents and launches from YESME.</p>
            <label>
              <input type="email" placeholder="Your email address" aria-label="Email address" />
              <button aria-label="Subscribe">→</button>
            </label>
          </div>
        </div>
        <div className="footer__giant">YESME</div>
        <div className="footer__legal">
          <span>© 2026 YESME</span>
          <span>Car · Home · Multipurpose</span>
          <span>Privacy · Terms</span>
        </div>
      </footer>
    </>
  );
}
