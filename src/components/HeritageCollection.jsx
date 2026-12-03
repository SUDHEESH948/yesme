import { Eyebrow } from "./ui";

const fragrances = [
  {
    number: "01",
    name: "Yesme multipurpose air freshener vanilla 100ml",
    family: "Warm · Gourmand · 100 ML",
    notes: "Creamy vanilla bean, amber, soft cedar",
    image: "/images/vanilla.png?v=2",
  },
  {
    number: "02",
    name: "Yesme multipurpose air freshener orange 100ml",
    family: "Vibrant · Sweet Citrus · 100 ML",
    notes: "Sun-ripened orange, neroli, warm zest",
    image: "/images/orange.png?v=2",
  },
  {
    number: "03",
    name: "Yesme multipurpose air freshener lavender 100ml",
    family: "Calm · Floral · 100 ML",
    notes: "Mountain lavender, crisp air, soft musk",
    image: "/images/lavender.png?v=2",
  },
  {
    number: "04",
    name: "Yesme multipurpose air freshener lemonade 100ml",
    family: "Crisp · Citrus · 100 ML",
    notes: "Zesty lemon, cool mint, sunlit dew",
    image: "/images/lemonade.png?v=2",
  },
  {
    number: "05",
    name: "Yesme multipurpose air freshener vanilla 50ml",
    family: "Warm · Gourmand · 50 ML",
    notes: "Creamy vanilla bean, amber, soft cedar",
    image: "/images/vanilla.png?v=2",
  },
  {
    number: "06",
    name: "Yesme multipurpose air freshener orange 50ml",
    family: "Vibrant · Sweet Citrus · 50 ML",
    notes: "Sun-ripened orange, neroli, warm zest",
    image: "/images/orange.png?v=2",
  },
  {
    number: "07",
    name: "Yesme multipurpose air freshener lavender 50ml",
    family: "Calm · Floral · 50 ML",
    notes: "Mountain lavender, crisp air, soft musk",
    image: "/images/lavender.png?v=2",
  },
  {
    number: "08",
    name: "Yesme multipurpose air freshener lemonade 50ml",
    family: "Crisp · Citrus · 50 ML",
    notes: "Zesty lemon, cool mint, sunlit dew",
    image: "/images/lemonade.png?v=2",
  },
];

export default function HeritageCollection({ craftImage, giftingImage }) {
  return (
    <>
      <section className="heritage section" id="heritage">
        <div className="heritage__ornament">✦</div>
        <div className="heritage__copy reveal">
          <Eyebrow>01 · Our Philosophy</Eyebrow>
          <h2>
            Elevate Every
            <br />
            <em>Journey.</em>
          </h2>
          <p className="lead">
            Designed to turn daily commutes and long highway drives into calm, refreshing escapes.
          </p>
          <p>
            Every YESME bottle is crafted as a multipurpose luxury mist for your car cabin, home, and personal space—formulated to neutralize odors and linger effortlessly.
          </p>
        </div>
        <div className="heritage__visual reveal">
          <div className="arch-image arch-image--main">
            <img src={craftImage} alt="YESME Vanilla car air freshener on dashboard" />
          </div>
          <div className="arch-image arch-image--detail">
            <img src={giftingImage} alt="YESME Orange car air freshener bottle" />
          </div>
          <span className="heritage__caption">
            Fine-mist luxury
            <br />
            in every bottle
          </span>
        </div>
        <p className="heritage__script">DRIVE FRESH</p>
      </section>

      <section className="collection section" id="fragrances">
        <header className="collection__header reveal">
          <div>
            <Eyebrow>02 · Car &amp; Space Mists</Eyebrow>
            <h2>
              Signature <em>Collection</em>
            </h2>
          </div>
          <p>Four distinct car air freshener scents. Crafted to refresh your cabin on every mile.</p>
        </header>
        <div className="collection__rail">
          <div className="collection__track">
            {[...fragrances, ...fragrances].map((item, index) => (
              <article className="fragrance" key={`${item.name}-${index}`}>
                <span className="fragrance__number">{item.number}</span>
                <div className={`fragrance__stage stage-${(index % fragrances.length) + 1}`}>
                  <div className="fragrance__halo" />
                  <img
                    src={item.image}
                    alt={`YESME ${item.name} car air freshener`}
                    className="fragrance__img"
                  />
                  <div className="fragrance__plinth" />
                </div>
                <div className="fragrance__info">
                  <p>{item.family}</p>
                  <h3>{item.name}</h3>
                  <span>{item.notes}</span>
                  <a href="#spotlight">
                    Discover <b>↗</b>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="swipe-hint">
          Drag to explore <span>→</span>
        </p>
      </section>

      <section className="notes section">
        <div className="notes__pattern" />
        <header className="notes__header reveal">
          <Eyebrow light>03 · Scent Architecture</Eyebrow>
          <h2>
            The Invisible <em>Drive.</em>
          </h2>
        </header>
        <div className="notes__composition reveal">
          <div className="ingredient ingredient--rose">
            Mountain
            <br />
            <em>Lavender</em>
            <span>01</span>
          </div>
          <div className="ingredient ingredient--saffron">
            Zesty
            <br />
            <em>Lemonade</em>
            <span>02</span>
          </div>
          <div className="ingredient ingredient--oud">
            Sunlit
            <br />
            <em>Orange</em>
            <span>03</span>
          </div>
          <div className="ingredient ingredient--musk">
            Creamy
            <br />
            <em>Vanilla</em>
            <span>04</span>
          </div>
          <div className="notes__bottle">
            <img
              src="/images/lavender.png?v=2"
              alt="YESME Multipurpose Car Air Freshener"
              className="notes__img"
            />
          </div>
          <div className="notes__rings">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="notes__legend">
          <p>
            <small>SIZES</small>100 ml &amp; 50 ml bottles
          </p>
          <p>
            <small>VERSATILITY</small>Car cabin · Home · Workspace
          </p>
          <p>
            <small>FINISH</small>Instant odor relief, zero residue
          </p>
        </div>
      </section>
    </>
  );
}
