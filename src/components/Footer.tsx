import { Camera, Globe, Phone } from "lucide-react";
import { LogoMark } from "./LogoMark";

export function Footer() {
  return (
    <footer className="bg-forest relative overflow-hidden rounded-[28px] px-6 pt-10 pb-14 text-white md:px-10 md:pt-12 md:pb-16">
      <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
        <a
          href="#"
          className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-85"
        >
          <LogoMark light className="h-7 w-7" />
          <span className="font-serif text-[22px] font-semibold tracking-tight">
            Hiên Mưa
          </span>
        </a>

        <p className="text-center text-[13px] text-white/60">
          Dự án mẫu phục vụ portfolio
        </p>

        <div className="flex items-center gap-3">
          <a
            href="#ghe-tham"
            aria-label="Website Hiên Mưa"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/85 transition-colors hover:bg-white/20"
          >
            <Globe className="h-4 w-4" />
          </a>
          <a
            href="#khong-gian"
            aria-label="Instagram Hiên Mưa"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/85 transition-colors hover:bg-white/20"
          >
            <Camera className="h-4 w-4" />
          </a>
          <a
            href="tel:0905418729"
            aria-label="Gọi Hiên Mưa"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/85 transition-colors hover:bg-white/20"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Subtle oversized watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 left-10 hidden font-serif text-[130px] leading-none font-bold tracking-tight text-white/4 select-none md:block"
      >
        Hiên Mưa
      </div>
    </footer>
  );
}
