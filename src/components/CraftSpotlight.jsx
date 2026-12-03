import { Eyebrow, getWhatsAppUrl } from "./ui";

export default function CraftSpotlight({ craftImage, giftingImage }) {
  return (
    <>
      <section className="craft" id="craft">
        <img
          src={craftImage}
          alt="YESME Vanilla car air freshener on open road"
        />
        <div className="craft__veil" />
        <div className="craft__copy reveal">
          <h2>
            Crafted for
            <br />
            <em>Every Mile.</em>
          </h2>
          <p>
            Engineered with an ultra-fine spray nozzle that disperses evenly
            across your car interior—refreshing upholstery, mats, and cabin air
            without harsh chemical heaviness.
          </p>
        </div>
        <span className="craft__index">YESME</span>
      </section>

      <section className="spotlight section" id="spotlight">
        <div className="spotlight__word">YESME</div>
        <div className="spotlight__silk" />
        <div className="spotlight__intro reveal">
          <Eyebrow>05 · The Bestseller</Eyebrow>
          <h2>
            Lavender
            <br />
            <em>Mist</em>
          </h2>
          <p>
            Multipurpose Car Air Freshener
            <br />
            Fine Mist Spray
          </p>
        </div>
        <div className="spotlight__product reveal">
          <img
            src="/images/lavender.png?v=2"
            alt="YESME Lavender Car Air Freshener"
            className="spotlight__img"
          />
        </div>
        <div className="spotlight__details reveal">
          <p>
            A tranquil twilight drive bottled for your dashboard. Fresh lavender
            eases road fatigue while crisp botanical notes keep your cabin
            effortlessly inviting.
          </p>
          <dl>
            <div>
              <dt>Sizes</dt>
              <dd>100 ml &amp; 50 ml</dd>
            </div>
            <div>
              <dt>Application</dt>
              <dd>Car Cabin &amp; Multipurpose</dd>
            </div>
            <div>
              <dt>Signature</dt>
              <dd>Calming Lavender</dd>
            </div>
          </dl>
          <a
            className="solid-button"
            href={getWhatsAppUrl("Hello YESME, I would like to enquire about YESME Lavender Mist.")}
            target="_blank"
            rel="noreferrer"
          >
            Enquire Now <span>↗</span>
          </a>
        </div>
      </section>

      <section className="gifting section">
        <div className="gifting__image reveal">
          <img
            src={giftingImage}
            alt="YESME Orange car air freshener presentation"
          />
        </div>
        <div className="gifting__copy reveal">
          <Eyebrow light>06 · Everyday Luxury</Eyebrow>
          <h2>
            Not Just a Freshener,
            <br />
            <em>A Luxury for Your Space.</em>
          </h2>
          <p>
            Sleek enough for your cupholder or glovebox, refined enough for your
            desk. YESME brings lasting freshness to every car, office, and gift
            set.
          </p>
        </div>
        <p className="gifting__script">PURE LUXURY</p>
      </section>
    </>
  );
}
