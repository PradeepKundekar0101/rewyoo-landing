import "@/App.css";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import StatsBanner from "@/components/landing/StatsBanner";
import HowItWorks from "@/components/landing/HowItWorks";
import ExploreSection from "@/components/landing/ExploreSection";
import DashboardGrid from "@/components/landing/DashboardGrid";
import CTABanner from "@/components/landing/CTABanner";
import Footer from "@/components/landing/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white" data-testid="app-root">
      <Header />
      <main>
        <HeroSection />
        <StatsBanner />
        <HowItWorks />
        <ExploreSection />
        <DashboardGrid />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
