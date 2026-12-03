import { useEffect, useState } from "react";
import NavbarHero from "./components/NavbarHero";
import HeritageCollection from "./components/HeritageCollection";
import CraftSpotlight from "./components/CraftSpotlight";
import JournalFooter from "./components/JournalFooter";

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
    </>
  );
}
