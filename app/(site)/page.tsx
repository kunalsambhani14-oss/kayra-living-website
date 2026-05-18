import { Hero } from "@/components/sections/Hero";
import { BrandIntroduction } from "@/components/sections/BrandIntroduction";
import { FeaturedCollections } from "@/components/sections/FeaturedCollections";
import { InspirationMosaic } from "@/components/sections/InspirationMosaic";
import { Craftsmanship } from "@/components/sections/Craftsmanship";
import { ChinaSourcingTeaser } from "@/components/sections/ChinaSourcingTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { homeContent } from "@/lib/content/home";

export default function HomePage() {
  const c = homeContent;
  return (
    <>
      <Hero data={c.hero} />
      <BrandIntroduction data={c.introduction} />
      <FeaturedCollections data={c.featuredCollections} />
      <InspirationMosaic data={c.inspiration} />
      <Craftsmanship data={c.craftsmanship} />
      <ChinaSourcingTeaser data={c.chinaTeaser} />
      <Testimonials data={c.testimonials} />
      <ConsultationCta data={c.consultationCta} />
    </>
  );
}
