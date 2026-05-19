import { Users, Building2, BarChart3, ShoppingBag, Star, CheckCircle } from "lucide-react";

const stats = [
  { icon: Users, value: "25,000+", label: "Students & Professionals" },
  { icon: Building2, value: "1,200+", label: "Institutes" },
  { icon: BarChart3, value: "2,500+", label: "Companies" },
  { icon: ShoppingBag, value: "5,000+", label: "Products & Services" },
  { icon: Star, value: "1,20,000+", label: "Reviews" },
  { icon: CheckCircle, value: "98%", label: "Trusted Community" },
];

const logos = [
  { name: "Google", colors: ["#4285F4", "#EA4335", "#FBBC05", "#34A853", "#4285F4", "#EA4335"] },
  { name: "Microsoft", color: "#737373" },
  { name: "Infosys", color: "#007CC3" },
  { name: "amazon", color: "#232F3E", italic: false },
  { name: "TCS", color: "#1A1A6C" },
  { name: "Wipro", color: "#44236B" },
  { name: "IBM", color: "#0530AD" },
  { name: "Flipkart", color: "#2874F0" },
  { name: "PhonePe", color: "#5F259F" },
];

export default function StatsBanner() {
  return (
    <section data-testid="stats-banner" className="bg-[#F9FAFB] border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Row */}
        <div
          data-testid="stats-row"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-12"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center gap-3" data-testid={`stat-item-${idx}`}>
                <div className="w-11 h-11 bg-orange-50 rounded-full flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-[#F05A28]" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900 leading-tight">{stat.value}</p>
                  <p className="text-[11px] text-gray-500">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Logos Row */}
        <div data-testid="logos-row" className="text-center">
          <p className="text-sm text-gray-400 mb-6">
            Trusted by students & professionals from
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {logos.map((logo) =>
              logo.colors ? (
                <span key={logo.name} className="text-2xl font-bold tracking-tight" data-testid={`logo-${logo.name.toLowerCase()}`}>
                  {logo.name.split("").map((char, i) => (
                    <span key={i} style={{ color: logo.colors[i % logo.colors.length] }}>{char}</span>
                  ))}
                </span>
              ) : (
                <span
                  key={logo.name}
                  className="text-xl md:text-2xl font-bold tracking-tight opacity-70 hover:opacity-100 transition-opacity"
                  style={{ color: logo.color }}
                  data-testid={`logo-${logo.name.toLowerCase()}`}
                >
                  {logo.name}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
