import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Hero } from "@/components/sections/hero";
import { WhatIsTo } from "@/components/sections/what-is-to";
import { AboutStory } from "@/components/sections/about-story";
import { CareJourney } from "@/components/sections/care-journey";
import { TrustAndAnswers } from "@/components/sections/trust-and-answers";
import { VideoSpotlight } from "@/components/sections/video-spotlight";
import { InstagramFeed } from "@/components/sections/instagram";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhatIsTo />
        <AboutStory />
        <CareJourney />
        <VideoSpotlight />
        <TrustAndAnswers />
        <InstagramFeed />
      </main>
      <Footer />
    </>
  );
}
