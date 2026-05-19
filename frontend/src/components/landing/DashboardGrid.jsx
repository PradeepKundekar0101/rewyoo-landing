import { Star, ArrowRight, Crown } from "lucide-react";

const AVATARS = [
  "https://images.unsplash.com/photo-1564564244660-5d73c057f2d2?crop=entropy&cs=srgb&fm=jpg&w=80&h=80&q=85",
  "https://images.unsplash.com/photo-1662850886700-4ec19bd30d11?crop=entropy&cs=srgb&fm=jpg&w=80&h=80&q=85",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&w=80&h=80&q=85",
  "https://images.unsplash.com/photo-1625241152315-4a698f74ceb7?crop=entropy&cs=srgb&fm=jpg&w=80&h=80&q=85",
  "https://images.pexels.com/photos/30735125/pexels-photo-30735125.jpeg?auto=compress&cs=tinysrgb&w=80&h=80",
  "https://images.pexels.com/photos/30034933/pexels-photo-30034933.jpeg?auto=compress&cs=tinysrgb&w=80&h=80",
];

const StarRating = ({ count = 5, size = 12 }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={size} className="fill-amber-400 text-amber-400" />
    ))}
  </div>
);

const trendingReviews = [
  {
    name: "Google",
    logoChar: "G",
    logoBg: "#4285F4",
    rating: 4.5,
    reviews: "2,345",
    snippet: "Great place to work! The freedom to innovate and the support from leaders is unmatched.",
    time: "2 hours ago",
  },
  {
    name: "iPhone 15",
    logoChar: "A",
    logoBg: "#1D1D1F",
    rating: 4.3,
    reviews: "1,234",
    snippet: "Excellent camera and performance. Battery life is impressive!",
    time: "5 hours ago",
  },
  {
    name: "Christ University",
    logoChar: "C",
    logoBg: "#7B2D26",
    rating: 4.3,
    reviews: "876",
    snippet: "Amazing campus life and supportive faculty. Placements are decent.",
    time: "1 day ago",
  },
];

const communityTestimonials = [
  {
    name: "Priya S.",
    role: "Student",
    avatar: AVATARS[2],
    quote: '"Rewyoo helped me choose the right college by reading honest reviews from seniors."',
  },
  {
    name: "Arjun M.",
    role: "Software Engineer",
    avatar: AVATARS[3],
    quote: '"Company reviews here are super authentic. Helped me a lot before joining."',
  },
  {
    name: "Neha R.",
    role: "Product Manager",
    avatar: AVATARS[4],
    quote: '"Product reviews are so detailed and helpful. My go-to place before buying anything."',
  },
];

const topContributors = [
  { name: "Rohit Verma", reviews: 245, followers: "1.2K", avatar: AVATARS[0] },
  { name: "Ananya Sharma", reviews: 198, followers: "1.1K", avatar: AVATARS[2] },
  { name: "Karthik R.", reviews: 176, followers: 980, avatar: AVATARS[3] },
  { name: "Sneha P.", reviews: 152, followers: 870, avatar: AVATARS[1] },
];

export default function DashboardGrid() {
  return (
    <section data-testid="dashboard-grid" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Trending Reviews */}
          <div
            data-testid="trending-reviews"
            className="bg-white rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Trending Reviews</h3>
              <button className="text-xs font-semibold text-[#F05A28] flex items-center gap-1 hover:underline">
                See all <ArrowRight size={12} />
              </button>
            </div>
            <div className="space-y-5">
              {trendingReviews.map((item) => (
                <div key={item.name} className="flex gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-white font-bold text-sm"
                    style={{ backgroundColor: item.logoBg }}
                  >
                    {item.logoChar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-bold text-gray-900">{item.name}</p>
                      <StarRating count={5} size={10} />
                      <span className="text-[10px] text-gray-400">({item.reviews})</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {item.snippet}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What Our Community Says */}
          <div
            data-testid="community-says"
            className="bg-white rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-6">
              What Our Community Says
            </h3>
            <div className="space-y-5">
              {communityTestimonials.map((t, idx) => (
                <div key={t.name} className="flex gap-3" data-testid={`community-testimonial-${idx}`}>
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-bold text-gray-900">{t.name}</p>
                    </div>
                    <p className="text-[11px] text-gray-400 mb-1">{t.role}</p>
                    <StarRating count={5} size={10} />
                    <p className="text-xs text-gray-600 leading-relaxed mt-1.5">{t.quote}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Contributors */}
          <div
            data-testid="top-contributors"
            className="bg-white rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Top Contributors</h3>
              <button className="text-xs font-semibold text-[#F05A28] flex items-center gap-1 hover:underline">
                See all <ArrowRight size={12} />
              </button>
            </div>
            <div className="space-y-4">
              {topContributors.map((c, idx) => (
                <div
                  key={c.name}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50/80 hover:bg-orange-50/50 transition-colors"
                  data-testid={`contributor-${idx}`}
                >
                  <span
                    className={`text-sm font-bold w-6 text-center shrink-0 ${
                      idx === 0 ? "text-[#F05A28]" : idx === 1 ? "text-amber-500" : idx === 2 ? "text-orange-400" : "text-gray-400"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <img
                    src={c.avatar}
                    alt={c.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900">{c.name}</p>
                    <p className="text-[11px] text-gray-500">
                      Reviews: {c.reviews} &middot; Followers {c.followers}
                    </p>
                  </div>
                  {idx === 0 && (
                    <Crown size={18} className="text-amber-400 fill-amber-400 shrink-0" />
                  )}
                  {idx === 1 && (
                    <Crown size={16} className="text-gray-400 fill-gray-300 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
