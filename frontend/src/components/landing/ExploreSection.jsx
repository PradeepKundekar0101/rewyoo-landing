import { Building2, Briefcase, ShoppingBag, CheckCircle, ArrowRight } from "lucide-react";

const INSTITUTE_IMG =
  "https://images.pexels.com/photos/19193975/pexels-photo-19193975.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const COMPANY_IMG =
  "https://images.pexels.com/photos/34626/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const PRODUCT_IMG =
  "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwaGVhZHBob25lcyUyMHByb2R1Y3R8ZW58MHx8fHwxNzc5MTg4MTkxfDA&ixlib=rb-4.1.0&q=85";

const cards = [
  {
    icon: Building2,
    title: "Institutes",
    subtitle: "Colleges, Universities, Schools & Coaching Centers",
    items: ["Campus Life", "Placements", "Faculty", "Infrastructure"],
    btnText: "Explore Institutes",
    image: INSTITUTE_IMG,
    bgColor: "bg-orange-50/60",
  },
  {
    icon: Briefcase,
    title: "Companies",
    subtitle: "Workplace Culture, Salaries, Reviews & more",
    items: ["Work Culture", "Career Growth", "Salaries & Benefits", "Job Security"],
    btnText: "Explore Companies",
    image: COMPANY_IMG,
    bgColor: "bg-amber-50/60",
  },
  {
    icon: ShoppingBag,
    title: "Products & Services",
    subtitle: "Genuine Reviews to Help You Choose Better",
    items: ["Features", "Value for Money", "Customer Support", "User Experience"],
    btnText: "Explore Products",
    image: PRODUCT_IMG,
    bgColor: "bg-orange-50/40",
  },
];

export default function ExploreSection() {
  return (
    <section data-testid="explore-section" className="bg-[#F9FAFB] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          data-testid="explore-title"
          className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 text-center mb-10 sm:mb-14"
        >
          Explore On <span className="text-[#F05A28]">Rewyoo</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                data-testid={`explore-card-${card.title.toLowerCase().replace(/\s+/g, "-")}`}
                className={`${card.bgColor} rounded-2xl border border-orange-100/50 overflow-hidden relative min-h-[380px] flex flex-col`}
              >
                <div className="p-6 flex-1 relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#F05A28] rounded-xl flex items-center justify-center">
                      <Icon size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{card.title}</h3>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">{card.subtitle}</p>

                  <ul className="space-y-2 mb-6">
                    {card.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle size={14} className="text-[#F05A28] shrink-0" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F05A28] hover:bg-[#D94B1F] text-white rounded-full text-sm font-semibold transition-colors"
                    data-testid={`explore-btn-${card.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {card.btnText} <ArrowRight size={14} />
                  </button>
                </div>

                {/* Image */}
                <div className="absolute bottom-0 right-0 w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover rounded-tl-3xl opacity-80"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
