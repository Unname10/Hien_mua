import { Menu, X } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "./LogoMark";

const NAV_LINKS = [
  { label: "Câu chuyện", href: "#cau-chuyen" },
  { label: "Menu", href: "#thuc-don" },
  { label: "Không gian", href: "#khong-gian" },
  { label: "Liên hệ", href: "#ghe-tham" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-40">
      <div className="border-border-warm/60 flex h-17 items-center justify-between rounded-[28px] border bg-[#F8FBF7]/95 px-5 backdrop-blur-md md:h-20.25 md:px-10">
        <a
          href="#"
          className="text-forest flex items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <LogoMark className="h-7 w-7" />
          <span className="font-serif text-[22px] font-semibold tracking-tight md:text-[24px]">
            Hiên Mưa
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-terracotta text-forest/80 text-[14px] font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#dat-ban"
            className="bg-terracotta hover:bg-terracotta-hover rounded-xl px-5 py-2.5 text-[14px] font-semibold text-white transition-colors"
          >
            Đặt bàn
          </a>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#dat-ban"
            className="bg-terracotta hover:bg-terracotta-hover rounded-xl px-4 py-2 text-[13px] font-semibold text-white transition-colors"
          >
            Đặt bàn
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            className="text-forest border-border-warm/60 flex h-9 w-9 items-center justify-center rounded-xl border bg-white/70"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-border-warm/60 mt-2 rounded-2xl border bg-[#F8FBF7]/95 p-4 shadow-lg backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="hover:bg-sage-section/60 text-forest rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
