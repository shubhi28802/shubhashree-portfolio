import type { Metadata } from "next";

import { AboutPreview } from "@/components/home/about-preview";
import { ContactCta } from "@/components/home/contact-cta";
import { ExperienceSnapshot } from "@/components/home/experience-snapshot";
import { Hero } from "@/components/home/hero";
import { HomeEntrance } from "@/components/home/home-entrance";
import { Philosophy } from "@/components/home/philosophy";
import { SelectedWork } from "@/components/home/selected-work";
import { Systems } from "@/components/home/systems";
import { hero } from "@/content/home";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: hero.support,
};

/**
 * Sections use top padding only (last section adds bottom), so gaps don’t
 * double between neighbors. Hero → Selected Work stays tighter (stack);
 * later sections use the section token.
 */
export default function HomePage() {
  return (
    <HomeEntrance>
      <Hero />
      <SelectedWork />
      <Philosophy />
      <ExperienceSnapshot />
      <Systems />
      <AboutPreview />
      <ContactCta />
    </HomeEntrance>
  );
}
