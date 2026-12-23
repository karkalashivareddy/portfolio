import type { Metadata } from "next";
import LivingArtLab from "../../components/hybrid/living/LivingArtLab";

export const metadata: Metadata = {
  title: "Living landscape study",
  robots: { index: false, follow: false },
};

export default function LivingArtLabPage() {
  return <LivingArtLab />;
}
