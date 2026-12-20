import type { Metadata } from "next";
import StudioPrototype from "../../components/studio/StudioPrototype";

export const metadata: Metadata = {
  title: "Studio Preview — The Invisible Engineer",
  description: "An interactive 3D prototype of The Architect moving from origin into a software system.",
  robots: { index: false, follow: false },
};

export default function StudioPreviewPage() {
  return <StudioPrototype />;
}
