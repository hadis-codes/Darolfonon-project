import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { CategoryWorlds } from "@/components/home/CategoryWorlds";
import { StoryCarousel } from "@/components/home/StoryCarousel";
import { NewestTabs } from "@/components/home/NewestTabs";
import { DealsSection } from "@/components/home/DealsSection";
import { EducationSection } from "@/components/home/EducationSection";
import { SchoolBanners } from "@/components/home/SchoolBanners";
import { StationerySection } from "@/components/home/StationerySection";
import { ArtSection } from "@/components/home/ArtSection";
import { SellerPicks } from "@/components/home/SellerPicks";
import { CommunityPreview } from "@/components/home/CommunityPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getHomeData } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getHomeData();

  return (
    <>
      <Hero />
      <TrustStrip />

      <section className="container-page pb-8 pt-9 sm:pb-12 sm:pt-14">
        <Reveal>
          <SectionHeading
            eyebrow="دنیای دارالفنون"
            title={<>چهار دنیا، یک <span className="text-gradient-gold">قفسه</span></>}
            description="لازم نیست دنبال هر چیز، جای دیگری بروی. اینجا از کتاب درسی تا رنگ و قلم‌مو، همه در یک مسیر کنار هم هستند."
            href="/shop"
            linkLabel="همه محصولات"
          />
        </Reveal>
        <CategoryWorlds counts={data.counts} />
      </section>

      <section className="container-page pb-12 sm:pb-16">
        <StoryCarousel products={[...data.educational, ...data.bestsellers, ...data.art, ...data.stationery, ...data.newest]} />
      </section>

      <section className="container-page section-pad !pt-2">
        <Reveal>
          <SectionHeading
            eyebrow="تازه به قفسه رسیده"
            title="انتخاب‌های تازه‌ی این هفته"
            description="کتاب‌ها و ابزارهایی که همین روزها به دارالفنون اضافه شده‌اند؛ با اطلاعات کامل و امکان نمایش سریع."
            href="/shop?sort=newest"
            linkLabel="همه تازه‌ها"
          />
        </Reveal>
        <NewestTabs products={data.newest} />
      </section>

      <DealsSection products={data.deals} />

      <EducationSection products={data.educational} />

      <div className="container-page pb-12 sm:pb-16">
        <SchoolBanners />
      </div>

      <StationerySection products={data.stationery} />
      <ArtSection products={data.art} />
      <SellerPicks products={data.sellerPicks} />
      <CommunityPreview reviews={data.reviews} />

      <section className="container-page py-10 sm:py-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.8rem] border border-[var(--line)] bg-[var(--surface-soft)] px-5 py-8 text-center sm:px-10">
            <div className="pointer-events-none absolute inset-0">
              <div className="hero-grid absolute inset-0 opacity-40" />
              <Sparkles className="absolute right-[12%] top-6 h-4 w-4 text-[var(--gold)] opacity-60" />
              <Sparkles className="absolute bottom-6 left-[15%] h-3 w-3 text-[var(--gold)] opacity-40" />
            </div>
            <p className="relative font-display text-[1.7rem] leading-relaxed text-[var(--ink)] sm:text-[2.1rem]">
              «کتاب و قلم، دو دوست قدیمی‌اند که همیشه راه را کوتاه‌تر می‌کنند.»
            </p>
            <p className="relative mt-2 text-[9.5px] text-[var(--muted)]">از دفترچه‌ی یادداشت‌های دارالفنون</p>
            <div className="relative mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <Link href="/shop" className="btn btn-primary">
                یک انتخاب تازه شروع کن <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
              <Link href="/community" className="btn btn-outline">
                داستان کتاب‌خوان‌ها را بخوان
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
