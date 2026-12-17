import {
  CheckCircle2,
  Clock,
  Map,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";

export function VisitAndBookingSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [datetime, setDatetime] = useState("");
  const [guests, setGuests] = useState("2");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="ghe-tham"
      className="bg-cream-section scroll-mt-24 rounded-[28px] px-6 py-12 md:px-10 md:py-16"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Opening hours & address */}
        <div className="lg:col-span-5">
          <div className="text-terracotta flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
            <span className="bg-terracotta h-1.5 w-1.5 rounded-full" />
            <span>05 — GHÉ THĂM</span>
          </div>

          <h2 className="text-forest mt-3 font-serif text-[32px] leading-tight font-semibold md:text-[38px]">
            Giờ mở cửa &amp; địa chỉ
          </h2>

          <div className="border-sage-bg mt-7 rounded-2xl border bg-white p-6 shadow-[0_4px_20px_rgba(31,53,41,0.04)]">
            <ul className="space-y-5">
              <li className="flex items-start gap-3.5">
                <Clock className="text-forest/55 mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="text-forest/55 text-[12px] font-medium">
                    Giờ mở cửa
                  </p>
                  <p className="text-forest mt-0.5 text-[15px] font-bold">
                    7:00 – 22:00 hằng ngày
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <MapPin className="text-forest/55 mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="text-forest/55 text-[12px] font-medium">
                    Địa chỉ
                  </p>
                  <p className="text-forest mt-0.5 text-[15px] font-bold">
                    Kiệt 28 Nguyễn Công Trứ, Phú Hội, TP. Huế
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <Phone className="text-forest/55 mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="text-forest/55 text-[12px] font-medium">
                    Điện thoại &amp; Zalo
                  </p>
                  <a
                    href="tel:0905418729"
                    className="hover:text-terracotta text-forest mt-0.5 inline-block text-[15px] font-bold transition-colors"
                  >
                    0905 418 729
                  </a>
                </div>
              </li>
            </ul>

            {/* Map Preview Card */}
            <div className="bg-sage-bg mt-6 flex flex-col items-center rounded-2xl px-5 py-7 text-center">
              <div className="text-forest/60 flex h-10 w-10 items-center justify-center rounded-full">
                <Map className="h-5 w-5" />
              </div>

              <p className="text-forest mt-2 text-[14px] font-bold">
                Bản đồ Hiên Mưa — Phú Hội, Huế
              </p>
              <p className="text-forest/60 mt-1 text-[12.5px]">
                Cách cầu Trường Tiền 5 phút đi bộ
              </p>

              <a
                href="https://maps.google.com/?q=Kiet+28+Nguyen+Cong+Tru,+Phu+Hoi,+Hue"
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest hover:bg-cream-section mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-[13px] font-semibold shadow-sm transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
                Xem chỉ đường
              </a>
            </div>
          </div>
        </div>

        {/* Right: Reservation Form */}
        <div id="dat-ban" className="scroll-mt-24 lg:col-span-7">
          <div className="text-terracotta flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
            <span className="bg-terracotta h-1.5 w-1.5 rounded-full" />
            <span>06 — ĐẶT BÀN</span>
          </div>

          <h2 className="text-forest mt-3 font-serif text-[32px] leading-tight font-semibold md:text-[38px]">
            Đặt bàn trước
          </h2>
          <p className="text-forest/65 mt-2 text-[14.5px]">
            Để lại thông tin để quán giữ góc vườn yên tĩnh cho bạn.
          </p>

          <form
            onSubmit={handleSubmit}
            className="border-sage-bg border-t-terracotta mt-6 rounded-2xl border border-t-[3px] bg-white p-6 shadow-[0_4px_20px_rgba(31,53,41,0.04)] md:p-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="text-forest mb-1.5 block text-[12.5px] font-semibold"
                >
                  Họ và tên
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Nguyễn Minh Anh"
                  className="text-forest placeholder:text-forest/35 border-border-warm/60 focus:border-terracotta w-full rounded-xl border bg-[#F4F7F3] px-3.5 py-2.5 text-[14px] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="text-forest mb-1.5 block text-[12.5px] font-semibold"
                >
                  Số điện thoại
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="0905 123 456"
                  className="text-forest placeholder:text-forest/35 border-border-warm/60 focus:border-terracotta w-full rounded-xl border bg-[#F4F7F3] px-3.5 py-2.5 text-[14px] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-datetime"
                  className="text-forest mb-1.5 block text-[12.5px] font-semibold"
                >
                  Ngày và giờ
                </label>
                <input
                  id="booking-datetime"
                  type="text"
                  value={datetime}
                  onChange={(e) => {
                    setDatetime(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="dd / mm / yyyy, hh:mm"
                  className="text-forest placeholder:text-forest/45 border-border-warm/60 focus:border-terracotta w-full rounded-xl border bg-[#F4F7F3] px-3.5 py-2.5 text-[14px] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-guests"
                  className="text-forest mb-1.5 block text-[12.5px] font-semibold"
                >
                  Số lượng khách
                </label>
                <input
                  id="booking-guests"
                  type="number"
                  min={1}
                  max={20}
                  value={guests}
                  onChange={(e) => {
                    setGuests(e.target.value);
                    setSubmitted(false);
                  }}
                  className="text-forest border-border-warm/60 focus:border-terracotta w-full rounded-xl border bg-[#F4F7F3] px-3.5 py-2.5 text-[14px] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="booking-note"
                className="text-forest mb-1.5 block text-[12.5px] font-semibold"
              >
                Ghi chú
              </label>
              <textarea
                id="booking-note"
                rows={3}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Ví dụ: Cần bàn có ổ cắm, ngồi góc vườn..."
                className="text-forest placeholder:text-forest/35 border-border-warm/60 focus:border-terracotta w-full resize-none rounded-xl border bg-[#F4F7F3] px-3.5 py-2.5 text-[14px] focus:bg-white focus:outline-none"
              />
            </div>

            {submitted && (
              <div className="bg-sage-section text-forest mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-[13.5px] font-medium">
                <CheckCircle2 className="text-forest h-4 w-4 shrink-0" />
                <span>
                  Hiên Mưa đã ghi nhận yêu cầu đặt bàn cho {guests || "2"} khách
                  {name ? ` (${name})` : ""}. Hẹn gặp bạn tại quán!
                </span>
              </div>
            )}

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="bg-terracotta hover:bg-terracotta-hover inline-flex cursor-pointer items-center justify-center rounded-xl px-6 py-3 text-[14px] font-semibold text-white transition-colors"
              >
                Gửi yêu cầu đặt bàn
              </button>

              <a
                href="https://zalo.me/0905418729"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-forest inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#17281F]"
              >
                <MessageSquare className="h-4 w-4" />
                Nhắn Zalo
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
