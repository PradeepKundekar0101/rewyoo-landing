import { UserPlus, Search, Star, Award, Rocket, ArrowRight } from "lucide-react";

const steps = [
  {
    num: 1,
    icon: UserPlus,
    title: "Create Profile",
    desc: "Sign up and build your academic & professional identity",
  },
  {
    num: 2,
    icon: Search,
    title: "Explore & Discover",
    desc: "Explore institutes, companies and products & services reviews",
  },
  {
    num: 3,
    icon: Star,
    title: "Share Your Experience",
    desc: "Write honest reviews and help others make better decisions",
  },
  {
    num: 4,
    icon: Award,
    title: "Build Reputation",
    desc: "Earn badges, build credibility and grow your digital identity",
  },
  {
    num: 5,
    icon: Rocket,
    title: "Unlock Opportunities",
    desc: "Get noticed by recruiters and unlock the right opportunities",
  },
];

export default function HowItWorks() {
  return (
    <section data-testid="how-it-works" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          data-testid="how-it-works-title"
          className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 text-center mb-10 sm:mb-16"
        >
          How <span className="text-[#F05A28]">Rewyoo</span> Works
        </h2>

        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-10 lg:gap-0">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="flex flex-col items-center lg:flex-1" data-testid={`step-${step.num}`}>
                {/* Step content */}
                <div className="flex flex-col items-center text-center w-full">
                  {/* Number badge */}
                  <div className="relative mb-3">
                    <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center">
                      <Icon size={28} className="text-[#F05A28]" />
                    </div>
                    <div className="absolute -top-1 -left-1 w-6 h-6 bg-[#F05A28] rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{step.num}</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-xs text-gray-500 max-w-[180px] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Arrow connector */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex items-center shrink-0 mt-[-60px]">
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 10H32" stroke="#F05A28" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5"/>
                      <path d="M28 5L35 10L28 15" stroke="#F05A28" strokeWidth="1.5" opacity="0.5"/>
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
