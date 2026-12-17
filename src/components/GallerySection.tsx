import gallery01 from "../assets/images/gallery-01.webp";
import gallery02 from "../assets/images/gallery-02.webp";
import gallery03 from "../assets/images/gallery-03.webp";
import gallery04 from "../assets/images/gallery-04.webp";
import gallery05 from "../assets/images/gallery-05.webp";
import gallery06 from "../assets/images/gallery-06.webp";

const GALLERY_ITEMS = [
  {
    num: "01",
    alt: "Lối vào khu vườn xanh mướt với đèn lồng tre ấm áp",
    src: gallery01,
    shapeClass: "rounded-2xl",
    badgePosition: "bottom-3 left-3",
    spanClass: "col-span-2 md:col-span-5",
    heightClass: "h-[230px] md:h-[260px]",
  },
  {
    num: "02",
    alt: "Góc bàn gỗ mộc mạc dưới tán cây vườn Huế",
    src: gallery02,
    shapeClass: "rounded-2xl",
    badgePosition: "bottom-3 left-3",
    spanClass: "col-span-1 md:col-span-3",
    heightClass: "h-[190px] md:h-[260px]",
  },
  {
    num: "03",
    alt: "Khoảng sân ngoài trời rợp bóng cây và ô dù trắng",
    src: gallery03,
    shapeClass: "rounded-t-[140px] rounded-b-2xl",
    badgePosition: "bottom-3 left-3",
    spanClass: "col-span-1 md:col-span-4",
    heightClass: "h-[190px] md:h-[260px]",
  },
  {
    num: "04",
    alt: "Cửa sổ nhìn ra vườn mưa với tách cà phê nóng",
    src: gallery04,
    shapeClass: "rounded-t-2xl rounded-b-[140px]",
    badgePosition: "top-3 left-3",
    spanClass: "col-span-1 md:col-span-3",
    heightClass: "h-[190px] md:h-[260px]",
  },
  {
    num: "05",
    alt: "Quầy pha chế gỗ ấm cúng tại Hiên Mưa",
    src: gallery05,
    shapeClass: "rounded-2xl",
    badgePosition: "bottom-3 left-3",
    spanClass: "col-span-1 md:col-span-4",
    heightClass: "h-[190px] md:h-[260px]",
  },
  {
    num: "06",
    alt: "Barista tỉ mỉ pha phin cà phê phục vụ khách",
    src: gallery06,
    shapeClass: "rounded-2xl",
    badgePosition: "bottom-3 left-3",
    spanClass: "col-span-2 md:col-span-5",
    heightClass: "h-[220px] md:h-[260px]",
  },
];

export function GallerySection() {
  return (
    <section
      id="khong-gian"
      className="bg-sage-section scroll-mt-24 rounded-[28px] px-6 py-12 md:px-10 md:py-16"
    >
      <div>
        <div className="text-terracotta flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span className="bg-terracotta h-1.5 w-1.5 rounded-full" />
          <span>03 — KHÔNG GIAN</span>
        </div>

        <h2 className="text-forest mt-3 font-serif text-[32px] leading-tight font-semibold md:text-[40px]">
          Góc vườn &amp; quầy pha chế
        </h2>

        <p className="text-forest/65 mt-2.5 text-[15px]">
          Sáu góc nhỏ thân quen tại Hiên Mưa.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3.5 md:grid-cols-12 md:gap-5">
        {GALLERY_ITEMS.map((item) => (
          <div
            key={item.num}
            className={`group relative overflow-hidden bg-[#C7D6CA] ${item.spanClass} ${item.heightClass} ${item.shapeClass}`}
          >
            <img
              loading="lazy"
              decoding="async"
              src={item.src}
              alt={item.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              className={`absolute ${item.badgePosition} text-forest bg-cream-section/95 inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-sm`}
            >
              {item.num}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
