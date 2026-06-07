import { Hero } from "@/components/sections/Hero";
import { Welcome } from "@/components/sections/Welcome";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { FamilyDining } from "@/components/sections/FamilyDining";
import { PlaygroundHighlight } from "@/components/sections/PlaygroundHighlight";
import { WhyFamilies } from "@/components/sections/WhyFamilies";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Reviews } from "@/components/sections/Reviews";
import { InstagramPreview } from "@/components/sections/InstagramPreview";
import { VisitCTA } from "@/components/sections/VisitCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <SignatureDishes />
      <FamilyDining />
      <PlaygroundHighlight />
      <WhyFamilies />
      <GalleryPreview />
      <Reviews />
      <InstagramPreview />
      <VisitCTA />
    </>
  );
}
