import { Footer } from "./components/Footer";
import { GallerySection } from "./components/GallerySection";
import { HeroSection } from "./components/HeroSection";
import { MenuSection } from "./components/MenuSection";
import { Navbar } from "./components/Navbar";
import { ReviewsSection } from "./components/ReviewsSection";
import { StorySection } from "./components/StorySection";
import { VisitAndBookingSection } from "./components/VisitAndBookingSection";

function App() {
  return (
    <div className="bg-sage-bg min-h-screen">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6">
        <Navbar />

        <main className="flex flex-col gap-5">
          <HeroSection />
          <StorySection />
          <MenuSection />
          <GallerySection />
          <ReviewsSection />
          <VisitAndBookingSection />
        </main>

        <Footer />
      </div>

      {/* Mobile Floating CTA */}
      <a
        href="#dat-ban"
        className="bg-forest fixed right-4 bottom-4 z-40 inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg transition-transform active:scale-95 md:hidden"
      >
        Đặt bàn / Zalo
      </a>
    </div>
  );
}

export default App;
