import AppTopBar from "@/layouts/AppTopBar";
import AppHeader from "@/layouts/AppHeader";
import AppFooter from "@/layouts/AppFooter";

// @ts-ignore: no type declarations available for slick-carousel CSS
import "slick-carousel/slick/slick.css";
// @ts-ignore: no type declarations available for slick-carousel CSS
import "slick-carousel/slick/slick-theme.css";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="z-20">
        <AppTopBar />
      </div>

      <header className="sticky top-0 z-50 w-full transition-all duration-300">
        <AppHeader />
      </header>

      <main className="relative z-10 min-h-screen -translate-y-20">
        {children}
      </main>

      <AppFooter />
    </div>
  );
}
