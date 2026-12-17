import { Coffee, Trees, Wifi } from "lucide-react";

const STORY_CARDS = [
  {
    num: "01",
    title: "Không gian vườn yên tĩnh",
    description:
      "Khoảng sân nhiều cây xanh, nhạc acoustic nhẹ nhàng, không ồn ào.",
    icon: Trees,
    featured: false,
  },
  {
    num: "02",
    title: "Cà phê pha tại chỗ",
    description:
      "Pha phin từng ly khi khách gọi, kem muối và trà sen ủ mới mỗi ngày.",
    icon: Coffee,
    featured: true,
  },
  {
    num: "03",
    title: "Wifi và ổ cắm đầy đủ",
    description:
      "Mạng ổn định, bàn gỗ rộng rãi và ổ cắm ngay cạnh mỗi góc ngồi.",
    icon: Wifi,
    featured: false,
  },
];

export function StorySection() {
  return (
    <section
      id="cau-chuyen"
      className="bg-sage-section scroll-mt-24 rounded-[28px] px-6 py-12 md:px-10 md:py-16"
    >
      <div className="max-w-170">
        <div className="text-terracotta flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span className="bg-terracotta h-1.5 w-1.5 rounded-full" />
          <span>01 — CÂU CHUYỆN</span>
        </div>

        <h2 className="text-forest mt-3 font-serif text-[32px] leading-tight font-semibold md:text-[40px]">
          Câu chuyện Hiên Mưa
        </h2>

        <p className="text-forest/75 mt-4 text-[15px] leading-[1.7]">
          Nép mình trong một con kiệt nhỏ rợp bóng cây giữa lòng Huế, Hiên Mưa
          giữ lại nếp nhà gỗ mộc mạc và khoảng sân vườn xanh mát. Ở đây, tiếng
          mưa rơi trên mái ngói hòa cùng hương cà phê rang mộc, đủ chậm để bạn
          học bài hay trò chuyện cùng người thương.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {STORY_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.num}
              className={`relative flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
                card.featured
                  ? "bg-terracotta text-white shadow-md"
                  : "text-forest bg-cream-section shadow-sm"
              }`}
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    card.featured
                      ? "text-terracotta bg-[#FFF3E8]"
                      : "bg-[#FFF3E8] text-[#B36B3F]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <span
                  className={`font-serif text-[28px] leading-none font-semibold ${
                    card.featured ? "text-white/25" : "text-forest/12"
                  }`}
                >
                  {card.num}
                </span>
              </div>

              <div className="mt-6">
                <h3
                  className={`text-[17px] font-bold ${
                    card.featured ? "text-white" : "text-forest"
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`mt-2 text-[14px] leading-relaxed ${
                    card.featured ? "text-white/85" : "text-forest/65"
                  }`}
                >
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
