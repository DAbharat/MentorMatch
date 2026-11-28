import Audiences from "@/components/landing/Audiences";
import CapabilityStrip from "@/components/landing/CapabilityStrip";
import FeatureGrid from "@/components/landing/FeatureGrid";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/landing/Footer";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import SessionLifecycle from "@/components/landing/SessionLifecycle";
import UnderTheHood from "@/components/landing/UnderTheHood";
import WorkflowSteps from "@/components/landing/WorkflowSteps";

export default function LandingPage() {
  return (
    <div id="top" className="landing-theme min-h-screen bg-mm-canvas text-mm-ink">
      <Header />
      <Hero />
      <CapabilityStrip />
      <WorkflowSteps />
      <FeatureGrid />
      <SessionLifecycle />
      <UnderTheHood />
      <Audiences />
      <FinalCta />
      <Footer />
    </div>
  );
}
