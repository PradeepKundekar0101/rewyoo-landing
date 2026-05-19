import {
  Star,
  CheckCircle,
  Building2,
  Briefcase,
  ShoppingBag,
  ArrowRight,
  Share2,
  ThumbsUp,
  Award,
  Users,
  GraduationCap,
  UserCheck,
} from "lucide-react";

const AVATARS = [
  "https://images.unsplash.com/photo-1564564244660-5d73c057f2d2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHw0fHxzbWlsaW5nJTIwcGVyc29uJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc5MTg4MTAyfDA&ixlib=rb-4.1.0&q=85&w=80&h=80",
  "https://images.unsplash.com/photo-1662850886700-4ec19bd30d11?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwzfHxzbWlsaW5nJTIwcGVyc29uJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc5MTg4MTAyfDA&ixlib=rb-4.1.0&q=85&w=80&h=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwxfHxzbWlsaW5nJTIwcGVyc29uJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc5MTg4MTAyfDA&ixlib=rb-4.1.0&q=85&w=80&h=80",
  "https://images.unsplash.com/photo-1625241152315-4a698f74ceb7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwyfHxzbWlsaW5nJTIwcGVyc29uJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzc5MTg4MTAyfDA&ixlib=rb-4.1.0&q=85&w=80&h=80",
];

const StarRating = ({ count = 5, size = 14 }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={size} className="fill-amber-400 text-amber-400" />
    ))}
  </div>
);

const ProfileCard = () => (
  <div
    data-testid="hero-profile-card"
    className="bg-white rounded-2xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] p-5 w-[280px] border border-gray-100"
  >
    <div className="flex items-center gap-3 mb-3">
      <img
        src={AVATARS[0]}
        alt="Ananya Sharma"
        className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-100"
      />
      <div>
        <p className="font-bold text-gray-900 text-sm">Ananya Sharma</p>
        <p className="text-xs text-gray-500">Student at Christ University</p>
        <p className="text-xs text-gray-400">Bangalore, Karnataka</p>
      </div>
    </div>
    <div className="flex items-center gap-1.5 mb-3">
      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-semibold rounded-full border border-green-200">
        <CheckCircle size={10} /> Verified User
      </span>
    </div>
    <div className="grid grid-cols-3 text-center mb-3 py-2 border-y border-gray-100">
      <div>
        <p className="text-sm font-bold text-gray-900">24</p>
        <p className="text-[10px] text-gray-500">Reviews</p>
      </div>
      <div>
        <p className="text-sm font-bold text-gray-900">230</p>
        <p className="text-[10px] text-gray-500">Helpful Votes</p>
      </div>
      <div>
        <p className="text-sm font-bold text-gray-900">164</p>
        <p className="text-[10px] text-gray-500">Followers</p>
      </div>
    </div>
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs font-semibold text-gray-700">Profile Strength</p>
        <p className="text-xs font-bold text-[#F05A28]">85%</p>
      </div>
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-[#F05A28] rounded-full" style={{ width: "85%" }} />
      </div>
    </div>
    <div className="mb-3">
      <p className="text-[10px] font-semibold text-gray-500 mb-1.5">Top Badges</p>
      <div className="flex gap-1.5">
        {["#F05A28", "#EAB308", "#22C55E", "#8B5CF6"].map((c, i) => (
          <div
            key={i}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: c + "20" }}
          >
            <Award size={14} style={{ color: c }} />
          </div>
        ))}
      </div>
    </div>
    <div>
      <p className="text-[10px] font-semibold text-gray-500 mb-1.5">Skills</p>
      <div className="flex flex-wrap gap-1">
        {["Communication", "Leadership", "Research"].map((s) => (
          <span
            key={s}
            className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-medium rounded-full"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const CompanyCard = () => (
  <div
    data-testid="hero-company-card"
    className="bg-white rounded-2xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] p-5 w-[300px] border border-gray-100"
  >
    <div className="flex gap-2 text-xs font-medium text-gray-500 mb-3 border-b border-gray-100 pb-2">
      <span className="text-[#F05A28] border-b-2 border-[#F05A28] pb-2 -mb-2.5">Top Companies</span>
      <span className="pb-2 -mb-2.5">Institutes</span>
      <span className="pb-2 -mb-2.5">Products & Services</span>
    </div>
    <div className="flex items-center gap-3 mb-3">
      <div className="w-10 h-10 rounded-lg bg-gray-50 grid grid-cols-2 gap-0.5 p-1.5">
        <div className="bg-[#F25022] rounded-sm" />
        <div className="bg-[#7FBA00] rounded-sm" />
        <div className="bg-[#00A4EF] rounded-sm" />
        <div className="bg-[#FFB900] rounded-sm" />
      </div>
      <div>
        <p className="font-bold text-gray-900 text-sm">Microsoft</p>
        <div className="flex items-center gap-1">
          <span className="text-sm font-bold text-gray-900">4.3</span>
          <StarRating count={4} size={12} />
          <Star size={12} className="fill-amber-400/40 text-amber-400/40" />
          <span className="text-[10px] text-gray-400">(1,234 Reviews)</span>
        </div>
      </div>
    </div>
    <div className="flex gap-2 text-[10px] font-medium text-gray-400 mb-3 border-b border-gray-100 pb-2">
      {["Overview", "Reviews", "Salaries", "Culture", "Benefits", "Jobs"].map((t, i) => (
        <span key={t} className={i === 0 ? "text-[#F05A28]" : ""}>
          {t}
        </span>
      ))}
    </div>
    <div className="mb-1">
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs font-semibold text-gray-700">Overall Rating</p>
      </div>
      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-2xl font-bold text-gray-900">4.3</span>
        <span className="text-xs text-gray-400">/5</span>
      </div>
      <StarRating count={4} size={14} />
    </div>
    <div className="space-y-1.5 mt-3">
      {[
        { label: "Work Culture", value: 4.4 },
        { label: "Salary & Benefits", value: 4.2 },
        { label: "Career Growth", value: 4.1 },
        { label: "Work-Life Balance", value: 4.2 },
        { label: "Job Security", value: 4.3 },
      ].map((m) => (
        <div key={m.label} className="flex items-center gap-2">
          <span className="text-[10px] text-gray-500 w-24 shrink-0">{m.label}</span>
          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#F05A28] rounded-full"
              style={{ width: `${(m.value / 5) * 100}%` }}
            />
          </div>
          <span className="text-[10px] font-semibold text-gray-600 w-6 text-right">
            {m.value}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const TestimonialCard = () => (
  <div
    data-testid="hero-testimonial-card"
    className="bg-white rounded-2xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] p-4 w-[300px] border border-gray-100"
  >
    <div className="flex items-start gap-2.5 mb-2">
      <img
        src={AVATARS[3]}
        alt="Rahul N."
        className="w-8 h-8 rounded-full object-cover"
      />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-900">Rahul N.</p>
            <p className="text-[10px] text-gray-400">Software Engineer</p>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-gray-400">2 days ago</span>
          </div>
        </div>
        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-green-50 text-green-700 text-[9px] font-semibold rounded-full border border-green-200 mt-1">
          <CheckCircle size={8} /> Verified Employee
        </span>
      </div>
    </div>
    <p className="text-[11px] text-gray-600 leading-relaxed mb-2">
      Amazing work culture, great learning opportunities and supportive team. Microsoft is the place where you grow!
    </p>
    <div className="flex items-center gap-3 text-[10px] text-gray-400">
      <span className="flex items-center gap-1">
        <ThumbsUp size={10} /> Helpful (24)
      </span>
      <span className="flex items-center gap-1">
        <Share2 size={10} /> Share
      </span>
    </div>
  </div>
);

const JoinAsCard = () => (
  <div
    data-testid="hero-joinas-card"
    className="bg-white rounded-2xl shadow-[0_20px_50px_rgb(0,0,0,0.1)] p-4 w-[140px] border border-gray-100"
  >
    <p className="text-xs font-bold text-gray-900 mb-3">Join as</p>
    <div className="space-y-2">
      {[
        { icon: GraduationCap, label: "Student" },
        { icon: UserCheck, label: "Professional" },
        { icon: Briefcase, label: "Recruiter" },
      ].map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="flex flex-col items-center gap-1 p-2 rounded-xl bg-gray-50 hover:bg-orange-50 transition-colors cursor-pointer"
        >
          <Icon size={16} className="text-[#F05A28]" />
          <span className="text-[10px] font-medium text-gray-700">{label}</span>
        </div>
      ))}
    </div>
  </div>
);

export default function HeroSection() {
  return (
    <section data-testid="hero-section" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div>
            <div
              data-testid="hero-badge"
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-orange-50 border border-orange-100 rounded-full mb-6"
            >
              <span className="text-[#F05A28]">
                <Award size={16} />
              </span>
              <span className="text-xs sm:text-sm font-medium text-gray-700">
                A Place Where Education, Careers & Experiences Meet
              </span>
            </div>

            <h1
              data-testid="hero-headline"
              className="text-3xl sm:text-4xl lg:text-[3.5rem] font-black tracking-tighter text-gray-900 leading-[1.3] sm:leading-[1.25] lg:leading-[1.3] mb-5 sm:mb-6"
            >
              Discover. Review.
              <br />
              Build Your Identity.
              <br />
              <span className="text-[#F05A28]">Unlock Opportunities.</span>
            </h1>

            <p
              data-testid="hero-subtext"
              className="text-base text-gray-500 leading-relaxed mb-8 max-w-lg"
            >
              Rewyoo is your trusted community to explore institutes, companies, products & services, and share real experiences that help others and shape your future.
            </p>

            {/* Category Chips */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-8" data-testid="hero-category-chips">
              {[
                { icon: Building2, label: "Institutes", sub: "Explore & Review" },
                { icon: Briefcase, label: "Companies", sub: "Workplace Insights" },
                { icon: ShoppingBag, label: "Products & Services", sub: "Honest Reviews" },
              ].map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-2.5 sm:py-3 bg-gray-50 border border-gray-100 rounded-xl hover:border-orange-200 hover:bg-orange-50/50 transition-colors cursor-pointer"
                >
                  <div className="w-9 h-9 bg-orange-50 rounded-lg flex items-center justify-center">
                    <Icon size={18} className="text-[#F05A28]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{label}</p>
                    <p className="text-[11px] text-gray-400">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8" data-testid="hero-cta-buttons">
              <button
                data-testid="hero-cta-get-started"
                className="px-7 py-3.5 bg-[#F05A28] hover:bg-[#D94B1F] text-white rounded-full font-semibold text-sm transition-colors shadow-lg shadow-orange-200/50 w-full sm:w-auto"
              >
                Get Started For Free
              </button>
              <button
                data-testid="hero-cta-explore"
                className="px-7 py-3.5 border-2 border-gray-200 hover:border-[#F05A28] hover:text-[#F05A28] text-gray-700 rounded-full font-semibold text-sm transition-colors w-full sm:w-auto"
              >
                Explore Reviews
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-3" data-testid="hero-social-proof">
              <div className="flex -space-x-2">
                {AVATARS.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-9 h-9 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div>
                <StarRating count={5} size={14} />
                <p className="text-xs text-gray-500 mt-0.5">
                  <span className="font-semibold text-gray-700">10,000+</span> students & professionals trust Rewyoo
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Floating Cards */}
          <div className="relative hidden lg:block" data-testid="hero-floating-cards">
            <div className="relative h-[580px]">
              {/* Profile Card */}
              <div className="absolute top-0 left-0 z-10 animate-float-slow">
                <ProfileCard />
              </div>
              {/* Company Card */}
              <div className="absolute top-0 right-0 z-20 animate-float-medium">
                <CompanyCard />
              </div>
              {/* Testimonial Card */}
              <div className="absolute bottom-12 left-4 z-30 animate-float-fast">
                <TestimonialCard />
              </div>
              {/* Join As Card */}
              <div className="absolute bottom-24 right-0 z-30 animate-float-slow">
                <JoinAsCard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
