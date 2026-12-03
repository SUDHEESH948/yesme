import { useEffect, useState } from "react";
import NavbarHero from "./components/NavbarHero";
import HeritageCollection from "./components/HeritageCollection";
import CraftSpotlight from "./components/CraftSpotlight";
import JournalFooter from "./components/JournalFooter";
import { getWhatsAppUrl } from "./components/ui";

const palaceImage = "/images/lavender.png?v=2";
const craftImage = "/images/vanilla.png?v=2";
const giftingImage = "/images/orange.png?v=2";
const journalImage = "/images/lemonade.png?v=2";
const desktopIntroVideo = "/images/WhatsApp%20Video%202026-12-03%20at%2010.02.56%20AM.mp4";
const mobileIntroVideo = "/images/erasio_gemini_generated_video_d9634f35.mp4";

export default function App() {
  const [introState, setIntroState] = useState("playing");
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 900px)").matches : false,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const onChange = (e) => setIsMobile(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const introVideoSrc = isMobile ? mobileIntroVideo : desktopIntroVideo;

  const closeIntro = () => {
    setIntroState((prev) => (prev === "done" ? prev : "fading"));
  };

  useEffect(() => {
    if (introState !== "fading") return;
    const timer = setTimeout(() => setIntroState("done"), 800);
    return () => clearTimeout(timer);
  }, [introState]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {introState !== "done" && (
        <div className={`intro ${introState === "fading" ? "is-fading" : ""}`}>
          <video
            className="intro__video"
            src={introVideoSrc}
            autoPlay
            muted
            playsInline
            onEnded={closeIntro}
            onError={closeIntro}
          />
          <button type="button" className="intro__skip" onClick={closeIntro}>
            Skip Intro <span>↗</span>
          </button>
        </div>
      )}

      <main>
        <NavbarHero palaceImage={palaceImage} />
        <HeritageCollection craftImage={craftImage} giftingImage={giftingImage} />
        <CraftSpotlight craftImage={craftImage} giftingImage={giftingImage} />
        <JournalFooter
          palaceImage={palaceImage}
          craftImage={craftImage}
          giftingImage={giftingImage}
          journalImage={journalImage}
        />
      </main>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Chat with YESME on WhatsApp (+91 96454 35555)"
        title="WhatsApp: 96454 35555"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4Z" />
          <path d="M9.3 8.8c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.4.7 1.1 1.4 1.9 1.8.2.1.4.1.5-.1l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.3.6-.1.7-.6 1.3-1.3 1.5-.7.2-1.6.1-2.8-.5-1.5-.7-2.9-2-3.7-3.5-.6-1.1-.7-2-.4-2.7.2-.4.5-.7.7-.9Z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
