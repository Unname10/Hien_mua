import { MessageSquare } from "lucide-react";
import heroRain from "../assets/images/hero-rain.webp";

const HERO_IMAGE = heroRain;

const HERO_FEATURES = [
  "Wifi mạnh",
  "Ổ cắm từng bàn",
  "Sân vườn xanh",
  "Nhạc acoustic",
];

const MARQUEE_ITEMS = [
  "CÀ PHÊ PHIN",
  "TRÀ SEN Ủ MỚI",
  "BÁNH BỘT LỌC NÓNG",
  "CHIỀU MƯA HUẾ",
  "KEM MUỐI",
];

export function HeroSection() {
  return (
    <div className="flex flex-col gap-5">
      {/* Hero Card */}
      <section className="relative flex min-h-145 flex-col justify-between overflow-hidden rounded-[28px] bg-[#1F241D] px-6 py-10 text-white md:min-h-170 md:px-10 md:py-16">
        {/* Background photo & atmospheric overlay */}
        <img
          fetchPriority="high"
          src={HERO_IMAGE}
          alt="Lá trúc dưới cơn mưa Huế tại Hiên Mưa"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#181C16]/85 via-[#181C16]/60 to-[#181C16]/35"
        />

        {/* Top-right 7-22h Circular Stamp */}
        <div className="relative z-10 flex justify-end md:absolute md:top-10 md:right-10">
          <div className="bg-terracotta flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full p-1.5 text-center shadow-lg md:h-28 md:w-28">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-white/45 px-2">
              <span className="text-[9px] font-semibold tracking-[0.12em] text-white/90 uppercase">
                MỞ MỖI NGÀY
              </span>
              <span className="my-0.5 font-serif text-[22px] leading-none font-bold text-white md:text-[26px]">
                7–22h
              </span>
              <span className="text-[10px] font-medium text-white/85">
                Hiên Mưa
              </span>
            </div>
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 my-auto max-w-165 pt-6 md:pt-12">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="bg-peach h-1.5 w-1.5 rounded-full" />
            <span className="text-[11px] font-semibold tracking-[0.12em] text-white/90 uppercase">
              QUÁN VƯỜN GIỮA LÒNG HUẾ
            </span>
          </div>

          <h1 className="text-cream-section font-serif text-[38px] leading-[1.12] font-semibold tracking-tight sm:text-[48px] md:text-[56px]">
            Một hiên nhỏ, một ly cà phê, một chiều{" "}
            <span className="text-peach">mưa Huế.</span>
          </h1>

          <p className="mt-4 max-w-120 text-[15px] leading-relaxed text-white/80 md:text-[16px]">
            Quán vườn yên tĩnh, hợp ngồi học bài và gặp bạn bè.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#dat-ban"
              className="bg-terracotta hover:bg-terracotta-hover inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[14px] font-semibold text-white transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              Đặt bàn qua Zalo
            </a>
            <a
              href="#thuc-don"
              className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-black/25 px-6 py-3.5 text-[14px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              Xem menu
            </a>
          </div>
        </div>

        {/* Bottom Feature Pills (visible on sm+) */}
        <div className="relative z-10 mt-10 hidden flex-wrap gap-2.5 sm:flex">
          {HERO_FEATURES.map((feat) => (
            <span
              key={feat}
              className="rounded-full border border-white/20 bg-black/30 px-4 py-1.5 text-[12px] font-medium text-white/90 backdrop-blur-sm"
            >
              {feat}
            </span>
          ))}
        </div>
      </section>

      {/* Marquee Band */}
      <div className="bg-terracotta overflow-hidden rounded-full py-3.5 text-white">
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="flex items-center text-[12px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase"
              >
                <span className="px-5">{item}</span>
                <span className="text-white/60" aria-hidden="true">
                  •
                </span>
              </span>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
