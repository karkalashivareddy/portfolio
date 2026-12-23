import HybridHome from "../components/hybrid/HybridHome";
import { getCodolioSnapshot } from "../lib/codolio";

export const dynamic = "force-dynamic";

/** Home uses the same dated live-or-fallback snapshot as Coding and Quick Review. */
export default async function HomePage() {
  const codingSnapshot = await getCodolioSnapshot();
  return <HybridHome codingSnapshot={codingSnapshot} />;
}
