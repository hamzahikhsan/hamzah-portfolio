import React from "react";
import { PageHero } from "@/components/PageHero";

/** The home hero is the shared page hero, so every page lays out the same way. */
export const Hero: React.FC = () => (
  <PageHero
    massiveTitle="HAMZAH IKHSAN"
    heading="Hamzah Ikhsan: Rebel, Disruptor, Product Designer"
    leftDescriptors={["Rebel", "Disruptor", "Product Designer"]}
    missionText="I turn ideas into digital products that are clear, considerate and useful."
    portraitImage="/assets/hamzah-formal-crop.webp"
    revealImage="/assets/hamzah-casual-crop.webp"
  />
);
