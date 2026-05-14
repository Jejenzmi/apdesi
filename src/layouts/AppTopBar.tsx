import { getSiteSetting } from "@/app/action";
import MarqueeBar from "./MarqueeBar";

export default async function AppTopBar() {
  const marquee = await getSiteSetting("marquee");

  const text =
    marquee ||
    "Portal Official Dewan Pimpinan Pusat Asosiasi Pemerintahan Desa Seluruh Indonesia (DPP APDESI) Merah Putih.";

  return <MarqueeBar items={[{ text, link: "#", linkLabel: "" }]} />;
}
