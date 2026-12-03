import { useEffect, useState } from "react";
import { Eyebrow } from "./ui";

const heroSlides = [
  {
    src: "/images/lavender.png?v=2",
    alt: "YESME Lavender luxury car air freshener on dashboard",
  },
  {
    src: "/images/lemonade.png?v=2",
    alt: "YESME Lemonade luxury car air freshener on dashboard",
  },
  {
    src: "/images/orange.png?v=2",
    alt: "YESME Orange luxury car air freshener on dashboard",
  },
  {
    src: "/images/vanilla.png?v=2",
    alt: "YESME Vanilla luxury car air freshener on dashboard",
  },
];

export default function NavbarHero({ palaceImage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = heroSlides.length
    ? heroSlides
    : [
        {
          src: palaceImage,
          alt: "YESME luxury car air freshener on dashboard",
        },
      ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      <nav className="nav">
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
        </button>
        <a className="nav__brand" href="#home">
          <img
            src="/logo/image.png"
            alt="YESME — You asked for luxury, we answered YESME"
            className="nav__logo"
          />
        </a>
        <div className={`nav__links ${menuOpen ? "is-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#heritage" onClick={() => setMenuOpen(false)}>
            Story
          </a>
          <a href="#fragrances" onClick={() => setMenuOpen(false)}>
            The Fragrance Collection
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero__pattern" />
        <div className="hero__ghost">YESME</div>
        <div className="hero__image-wrap">
          {slides.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={index === activeIndex ? "is-active" : ""}
            />
          ))}
        </div>
        <div className="hero__copy">
          <h1>
            Scent Your
            <br />
            <em>Journey.</em>
          </h1>
          <p>
            Experience the art of fine fragrance. Crafted to elevate every drive
            with timeless elegance.
          </p>
        </div>
      </section>
    </>
  );
}
