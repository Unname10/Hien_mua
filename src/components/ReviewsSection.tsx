import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Thảo Nguyên",
    quote:
      "“Quán yên tĩnh đúng chất Huế, ngồi ngoài hiên nghe mưa rơi làm đồ án rất tập trung. Cà phê muối béo vừa, không bị ngọt gắt.”",
  },
  {
    name: "Minh Quang",
    quote:
      "“Bàn nào cũng có ổ cắm tiện lợi, wifi mạnh. Cuối tuần hay rủ bạn qua đây vừa uống trà sen vừa ăn bánh bột lọc nóng.”",
  },
  {
    name: "Lan Hương",
    quote:
      "“Góc vườn xanh mát, các bạn pha chế nhẹ nhàng dễ thương. Chiều mưa ghé làm ly trà gừng mật ong là thấy bình yên hẳn.”",
  },
];

export function ReviewsSection() {
  return (
    <section className="bg-cream-section rounded-[28px] px-6 py-12 md:px-10 md:py-16">
      <div>
        <div className="text-terracotta flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span className="bg-terracotta h-1.5 w-1.5 rounded-full" />
          <span>04 — KHÁCH NÓI GÌ</span>
        </div>

        <h2 className="text-forest mt-3 font-serif text-[32px] leading-tight font-semibold md:text-[40px]">
          Khách ghé Hiên nói gì
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {REVIEWS.map((review) => (
          <article
            key={review.name}
            className="border-sage-bg relative flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-[0_4px_20px_rgba(31,53,41,0.04)]"
          >
            {/* Decorative quote mark */}
            <span
              aria-hidden="true"
              className="text-forest/10 pointer-events-none absolute top-4 right-5 font-serif text-[44px] leading-none select-none"
            >
              ““
            </span>

            <div>
              <div className="text-terracotta flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>

              <p className="text-forest/75 mt-4 text-[14px] leading-[1.7]">
                {review.quote}
              </p>
            </div>

            <p className="text-forest mt-6 text-[14px] font-bold">
              {review.name}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
