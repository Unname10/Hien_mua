import { useState } from "react";

type MenuCategory = "caphe" | "tra" | "banhhue";

interface MenuItem {
  name: string;
  price: string;
  description: string;
}

const TABS: { id: MenuCategory; label: string }[] = [
  { id: "caphe", label: "Cà phê" },
  { id: "tra", label: "Trà" },
  { id: "banhhue", label: "Bánh Huế" },
];

const MENU_DATA: Record<MenuCategory, MenuItem[]> = {
  caphe: [
    {
      name: "Cà phê muối",
      price: "35k",
      description: "Cà phê phin đậm đà phủ lớp kem muối béo mặn dịu nhẹ.",
    },
    {
      name: "Bạc xỉu hiên nhà",
      price: "35k",
      description: "Sữa tươi ấm hòa quyện cà phê rang mộc, ngọt thanh.",
    },
    {
      name: "Cà phê đen đá",
      price: "29k",
      description: "Hạt Robusta pha phin chậm, hương thơm nồng ấm.",
    },
    {
      name: "Cà phê sữa nóng",
      price: "32k",
      description: "Ly cà phê sữa đặc ấm tay cho những buổi chiều mưa.",
    },
  ],
  tra: [
    {
      name: "Trà sen ủ lạnh",
      price: "38k",
      description: "Trà xanh ướp gạo sen hồ Tịnh Tâm, thanh mát dịu hương.",
    },
    {
      name: "Trà gừng mật ong",
      price: "35k",
      description:
        "Gừng sẻ Huế ấm nồng kết hợp mật ong rừng và lát chanh tươi.",
    },
    {
      name: "Trà đào cam sả",
      price: "39k",
      description: "Hương sả vườn thanh tao cùng đào ngâm giòn ngọt tự nhiên.",
    },
    {
      name: "Trà hoa cúc táo đỏ",
      price: "36k",
      description: "Thức uống nhẹ nhàng giúp thư giãn khi đọc sách và học bài.",
    },
  ],
  banhhue: [
    {
      name: "Bánh bột lọc nóng",
      price: "35k",
      description:
        "Bánh lọc lá chuối hấp nóng hổi, nhân tôm thịt đậm vị nước mắm ớt.",
    },
    {
      name: "Bánh nậm truyền thống",
      price: "32k",
      description: "Bột gạo mềm mịn gói lá dong, nhân tôm chấy thơm bùi.",
    },
    {
      name: "Bánh ít ram giòn",
      price: "35k",
      description:
        "Vỏ nếp dẻo quyện đế ram chiên giòn rụm, ăn kèm nước mắm Huế.",
    },
    {
      name: "Bánh chuối nướng",
      price: "28k",
      description: "Bánh chuối sứ nướng thơm lừng, mềm ẩm ăn cùng cà phê phin.",
    },
  ],
};

export function MenuSection() {
  const [activeTab, setActiveTab] = useState<MenuCategory>("caphe");

  return (
    <section
      id="thuc-don"
      className="bg-cream-section scroll-mt-24 rounded-[28px] px-6 py-12 md:px-10 md:py-16"
    >
      <div>
        <div className="text-terracotta flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span className="bg-terracotta h-1.5 w-1.5 rounded-full" />
          <span>02 — THỰC ĐƠN</span>
        </div>

        <h2 className="text-forest mt-3 font-serif text-[32px] leading-tight font-semibold md:text-[40px]">
          Thực đơn nhà Hiên
        </h2>

        <p className="text-forest/65 mt-2.5 text-[15px]">
          Pha chế thủ công từ nguyên liệu địa phương Huế.
        </p>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Danh mục thực đơn"
          className="bg-sage-bg mt-7 inline-flex rounded-xl p-1"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-lg px-5 py-2 text-[13px] font-semibold transition-all ${
                  isActive
                    ? "bg-terracotta text-white shadow-sm"
                    : "text-forest/70 hover:text-forest"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {MENU_DATA[activeTab].map((item) => (
          <div
            key={item.name}
            className="border-sage-bg border-l-terracotta flex flex-col justify-between rounded-2xl border border-l-[3px] bg-white p-5 shadow-[0_4px_20px_rgba(31,53,41,0.04)] transition-shadow hover:shadow-[0_6px_24px_rgba(31,53,41,0.08)] md:p-6"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-forest text-[16px] font-bold">{item.name}</h3>
              <span className="text-terracotta shrink-0 font-serif text-[16px] font-semibold">
                {item.price}
              </span>
            </div>
            <p className="text-forest/65 mt-2 text-[13.5px] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
