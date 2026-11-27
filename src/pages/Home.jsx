import HeroTunnel from "../components/HeroTunnel.jsx";
import { REDUCED } from "../lib/quality.js";
import HeroCarousel from "../components/HeroCarousel.jsx";
import LeaguePanorama from "../components/LeaguePanorama.jsx";
import MediaSection from "../components/MediaSection.jsx";
import CollabSection from "../components/CollabSection.jsx";
import TeamsMarquee from "../components/TeamsMarquee.jsx";
import { news } from "../data/content.js";

export default function Home() {
  const featured = news.filter((n) => n.featured);

  return (
    <>
      {REDUCED ? <HeroCarousel slides={featured} /> : <HeroTunnel slides={featured} />}
      <TeamsMarquee />
      <LeaguePanorama />
      <MediaSection />
      <CollabSection />
    </>
  );
}
