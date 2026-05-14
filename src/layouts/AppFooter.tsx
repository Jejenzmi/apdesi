import Link from "next/link";
import Image from "next/image";
import { SiGooglemaps } from "react-icons/si";
import { BsWhatsapp } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { FaYoutube, FaXTwitter, FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa6";

import { FooterMenu, FooterLayanan } from "@/constants/footer-menu";
import { getMultipleSettings } from "@/app/action";

function isSafeUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export default async function Footer() {
  const s = await getMultipleSettings([
    "footer_org_name",
    "footer_address",
    "footer_phone",
    "footer_email",
    "footer_copyright",
    "social_facebook",
    "social_instagram",
    "social_youtube",
    "social_twitter",
    "social_tiktok",
  ]);

  const orgName = s.footer_org_name || "Asosiasi Pemerintahan Desa Seluruh Indonesia Merah Putih";
  const address = s.footer_address || "Jln. Gandaria 1 No.87 Keramat Pela, Kec. Kebayoran Baru, Jakarta Selatan.";
  const phone = s.footer_phone || "(+62) 82121468180 | (+62) 82315452323";
  const email = s.footer_email || "apdesimerahputih@gmail.com";
  const copyright = s.footer_copyright || "© 2025 | APDESI Merah Putih - Hak Cipta Dilindungi";

  const socials = [
    { icon: <FaFacebookF />, url: s.social_facebook, label: "Facebook" },
    { icon: <FaXTwitter />, url: s.social_twitter, label: "Twitter" },
    { icon: <FaInstagram />, url: s.social_instagram, label: "Instagram" },
    { icon: <FaTiktok />, url: s.social_tiktok, label: "TikTok" },
    { icon: <FaYoutube />, url: s.social_youtube, label: "YouTube" },
  ].filter((s) => isSafeUrl(s.url));

  return (
    <footer className="relative min-h-[400px] text-center text-white overflow-hidden bg-gradient-to-br from-[#D52020] to-[#6F1111] rounded-t-2xl lg:rounded-t-[30px]">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          fill
          alt="Footer Background"
          className="object-cover opacity-20"
          sizes="100vw"
          src="/images/bg-footer.jpg"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-6 px-4 py-6 mx-auto utils-container 2xl:py-8 md:py-6 md:gap-12">
        <div className="flex flex-col gap-4 pb-8 border-b-2 border-white/20 md:flex-row md:items-center md:justify-between">
          <p className="hidden text-sm md:text-base text-start">
            Ada pertanyaan, ide, atau ingin berkolaborasi? Kami siap membantu
            mewujudkan <br />
            APDESI Merah Putih yang lebih digital dan terhubung.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-6 sm:grid-cols-3">
          <div className="flex flex-col items-start col-span-2 gap-3 sm:col-span-4 text-start me-4">
            <div className="flex items-center mb-4 space-x-3 transition-all duration-500">
              <div className="relative h-16 w-14">
                <Image
                  fill
                  alt="Logo APDESI"
                  className="transition-all duration-500"
                  sizes="80px"
                  src="/images/apdesi-logo.webp"
                  style={{ objectFit: "contain" }}
                />
              </div>

              <div className="flex flex-col gap-0 transition-all duration-500">
                <span className="font-semibold">{orgName}</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <SiGooglemaps />
                <p>{address}</p>
              </div>
              <div className="flex items-center gap-2">
                <BsWhatsapp />
                <p>{phone}</p>
              </div>
              <div className="flex items-center gap-2">
                <MdEmail />
                <p>{email}</p>
              </div>
            </div>

            {socials.length > 0 && (
              <div className="flex items-center gap-3 mt-4">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/30 text-white hover:bg-white/20 transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {[
            { title: "Menu", data: FooterMenu },
            { title: "Profil", data: FooterLayanan },
          ].map((section, i) => (
            <div
              key={i}
              className="flex flex-col gap-4 text-sm text-start 2xl:text-base"
            >
              <h1 className="font-semibold text-white">{section.title}</h1>
              <div className="flex flex-col gap-1">
                {section.data.map((item, index) => (
                  <Link
                    key={index}
                    className="duration-300 text-white/70 hover:text-white hover:underline"
                    href={item.link}
                  >
                    {item.judul}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 py-4 bg-[#6B1010]">
        <p className="text-sm text-white/90">{copyright}</p>
        <p className="text-xs text-white/40 mt-1">
          Powered by{" "}
          <a
            href="https://zenmultimedia.co.id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white underline underline-offset-2 transition-colors"
          >
            PT Zen Multimedia Indonesia
          </a>
        </p>
      </div>
    </footer>
  );
}
